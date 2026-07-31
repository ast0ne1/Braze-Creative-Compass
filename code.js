// Compiled from src/code.ts
// Main plugin code - runs in Figma sandbox

// Show the plugin UI
figma.showUI(__html__, {
    width: 400,
    height: 600,
    themeColors: true
});

// Store current selection
var currentSelection = [];

// Listen for selection changes
figma.on('selectionchange', function () {
    currentSelection = figma.currentPage.selection;
    analyzeSelection();
});

// Analyze the current selection and send data to UI
function analyzeSelection() {
    if (currentSelection.length === 0) {
        figma.ui.postMessage({
            type: 'selection-changed',
            data: { hasSelection: false }
        });
        return;
    }

    var node = currentSelection[0]; // Analyze first selected node
    var analysisData = {
        hasSelection: true,
        nodeType: node.type,
        nodeName: node.name
    };

    // Analyze text nodes
    if (node.type === 'TEXT') {
        var textNode = node;
        analysisData.text = {
            content: textNode.characters,
            length: textNode.characters.length,
            fontSize: typeof textNode.fontSize === 'number' ? textNode.fontSize : 12,
            fontFamily: typeof textNode.fontName === 'object' ? textNode.fontName.family : 'Unknown'
        };
    }

    // Analyze frame/image nodes
    if (node.type === 'FRAME' || node.type === 'RECTANGLE' || node.type === 'COMPONENT' || node.type === 'INSTANCE') {
        analysisData.dimensions = {
            width: node.width,
            height: node.height,
            aspectRatio: calculateAspectRatio(node.width, node.height)
        };

        // Check for fills (images)
        if ('fills' in node && Array.isArray(node.fills)) {
            var imageFill = node.fills.find(function (fill) { return fill.type === 'IMAGE'; });
            if (imageFill) {
                analysisData.hasImage = true;
            }
        }
    }

    // Check for color/background (for contrast checking)
    if ('fills' in node && Array.isArray(node.fills)) {
        var solidFill = node.fills.find(function (fill) { return fill.type === 'SOLID'; });
        if (solidFill && solidFill.type === 'SOLID') {
            analysisData.backgroundColor = {
                r: solidFill.color.r,
                g: solidFill.color.g,
                b: solidFill.color.b,
                a: solidFill.opacity || 1
            };
        }
    }

    // For text nodes, get the text color
    if (node.type === 'TEXT') {
        var textNode = node;
        if (typeof textNode.fills !== 'symbol' && Array.isArray(textNode.fills)) {
            var textFill = textNode.fills.find(function (fill) { return fill.type === 'SOLID'; });
            if (textFill && textFill.type === 'SOLID') {
                analysisData.textColor = {
                    r: textFill.color.r,
                    g: textFill.color.g,
                    b: textFill.color.b,
                    a: textFill.opacity || 1
                };
            }
        }
    }

    figma.ui.postMessage({
        type: 'selection-changed',
        data: analysisData
    });
}

// Helper function to calculate aspect ratio
function calculateAspectRatio(width, height) {
    function gcd(a, b) {
        return b === 0 ? a : gcd(b, a % b);
    }
    var divisor = gcd(Math.round(width), Math.round(height));
    var ratioWidth = Math.round(width) / divisor;
    var ratioHeight = Math.round(height) / divisor;
    return ratioWidth + ":" + ratioHeight;
}

// Profile storage
async function loadProfilesFromStorage() {
    try {
        const stored = await figma.clientStorage.getAsync('braze-profiles');
        if (stored) {
            return stored;
        }
    } catch (err) {
        console.error('Error loading profiles:', err);
    }
    return { profiles: [], defaultProfileId: 'braze-default' };
}

async function saveProfilesToStorage(data) {
    try {
        await figma.clientStorage.setAsync('braze-profiles', data);
    } catch (err) {
        console.error('Error saving profiles:', err);
        figma.notify('Error saving profiles', { error: true });
    }
}

// Load profiles on startup
loadProfilesFromStorage().then(function (data) {
    figma.ui.postMessage({
        type: 'profiles-loaded',
        data: data
    });
});

// Listen for messages from the UI
figma.ui.onmessage = function (msg) {
    switch (msg.type) {
        case 'create-safe-zone':
            createSafeZoneOverlay(msg.data);
            break;

        case 'scan-page':
            scanPage();
            break;

        case 'select-node':
            const node = figma.getNodeById(msg.id);
            if (node) {
                figma.currentPage.selection = [node];
                figma.viewport.scrollAndZoomIntoView([node]);
            }
            break;

        case 'resize-window':
            figma.ui.resize(msg.data.width, msg.data.height);
            break;

        case 'close':
            figma.closePlugin();
            break;

        case 'notify':
            figma.notify(msg.data.message, { timeout: msg.data.timeout || 2000 });
            break;

        case 'load-profiles':
            loadProfilesFromStorage().then(function (data) {
                figma.ui.postMessage({
                    type: 'profiles-loaded',
                    data: data
                });
            });
            break;

        case 'save-profiles':
            saveProfilesToStorage(msg.data).then(function () {
                figma.notify('Profiles saved', { timeout: 1000 });
            });
            break;
    }
};

// Scan values
const CHANNEL_KEYWORDS = {
    'mobilePush': ['mobile push', 'push notification', 'android push', 'ios push'],
    'inAppMessages': ['iam', 'in-app', 'slideup', 'modal', 'fullscreen'],
    'contentCards': ['content card', 'news feed'],
    'email': ['email', 'newsletter'],
    'webPush': ['web push'],
    'sms': ['sms', 'mms', 'text message'],
    'whatsapp': ['whatsapp']
};

function scanPage() {
    const frames = figma.currentPage.findAll(node =>
        node.type === 'FRAME' || node.type === 'COMPONENT'
    );

    const results = [];

    frames.forEach(frame => {
        const frameName = frame.name.toLowerCase();
        let detectedChannel = null;

        // Identify channel from frame name
        for (const [channel, keywords] of Object.entries(CHANNEL_KEYWORDS)) {
            if (keywords.some(k => frameName.includes(k))) {
                detectedChannel = channel;
                break;
            }
        }

        if (detectedChannel) {
            // Found a potential Braze frame, scan ALL descendants recursively
            const childData = [];

            // Helper to get simple Text/Image data
            const getChildInfo = (node) => {
                if (node.type === 'TEXT') {
                    return {
                        id: node.id,
                        name: node.name,
                        parentName: node.parent ? node.parent.name : '',
                        type: 'TEXT',
                        content: node.characters,
                        length: node.characters.length
                    };
                } else if (node.type === 'RECTANGLE' || node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE') {
                    // Check for image fills
                    const hasImage = Array.isArray(node.fills) && node.fills.some(f => f.type === 'IMAGE');
                    if (hasImage) {
                        return {
                            id: node.id,
                            name: node.name,
                            type: 'IMAGE', // Treat as image container for validation
                            width: node.width,
                            height: node.height,
                            aspectRatio: calculateAspectRatio(node.width, node.height),
                            hasImage: true
                        };
                    }
                }
                return null;
            };

            // Use findAll to get all relevant nodes in the subtree
            const descendants = frame.findAll(node =>
                node.type === 'TEXT' ||
                node.type === 'RECTANGLE' ||
                node.type === 'FRAME' ||
                node.type === 'COMPONENT' ||
                node.type === 'INSTANCE'
            );

            descendants.forEach(child => {
                const info = getChildInfo(child);
                if (info) childData.push(info);
            });

            results.push({
                id: frame.id,
                name: frame.name,
                channel: detectedChannel,
                children: childData
            });
        }
    });

    figma.ui.postMessage({
        type: 'scan-results-raw',
        data: results
    });
}

// Create a safe zone overlay for fullscreen IAMs
function createSafeZoneOverlay(data) {
    if (currentSelection.length === 0) {
        figma.notify('Please select a frame first');
        return;
    }

    var parent = currentSelection[0];
    if (parent.type !== 'FRAME' && parent.type !== 'COMPONENT') {
        figma.notify('Please select a frame or component');
        return;
    }

    // Create a rectangle for the safe zone guide
    var safeZone = figma.createRectangle();
    safeZone.name = 'Safe Zone Guide';
    safeZone.x = data.margin;
    safeZone.y = data.margin;
    safeZone.resize(
        parent.width - (data.margin * 2),
        parent.height - (data.margin * 2)
    );

    // Style the safe zone
    safeZone.fills = [];
    safeZone.strokes = [{ type: 'SOLID', color: { r: 0, g: 0.8, b: 0.4 } }];
    safeZone.strokeWeight = 2;
    safeZone.dashPattern = [5, 5];
    safeZone.opacity = 0.7;
    safeZone.locked = true;

    // Add to parent
    parent.appendChild(safeZone);

    figma.notify('Safe zone overlay created');
}

// Initial analysis on plugin load
analyzeSelection();
