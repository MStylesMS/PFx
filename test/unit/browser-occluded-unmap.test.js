/**
 * Opt-in unmap of the kiosk window while video is in front.
 */

jest.mock('child_process', () => ({
    execSync: jest.fn()
}));

const { execSync } = require('child_process');
const ScreenZoneBrowserController = require('../../lib/zones/screen-zone-browser-controller');

function zone(throttle) {
    return {
        display: ':0',
        logger: { debug: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn() },
        browserManager: {
            throttleWhenOccluded: throttle,
            windowId: '42',
            enabled: true,
            className: 'ParadoxBrowser'
        },
        currentState: {},
        windowManager: {}
    };
}

describe('browser window mapping while occluded', () => {
    beforeEach(() => {
        execSync.mockClear();
    });

    test('unmaps the window when the zone opted in', () => {
        const controller = new ScreenZoneBrowserController(zone(true));
        controller._setBrowserMapped(false);
        expect(execSync).toHaveBeenCalledWith(
            'xdotool windowunmap 42',
            expect.objectContaining({ env: expect.objectContaining({ DISPLAY: ':0' }) })
        );
    });

    test('maps the window again when it is shown', () => {
        const controller = new ScreenZoneBrowserController(zone(true));
        controller._setBrowserMapped(true);
        expect(execSync).toHaveBeenCalledWith(
            'xdotool windowmap 42',
            expect.objectContaining({ env: expect.objectContaining({ DISPLAY: ':0' }) })
        );
    });

    test('does not touch the window when the zone keeps the page awake', () => {
        const controller = new ScreenZoneBrowserController(zone(false));
        controller._setBrowserMapped(false);
        expect(execSync).not.toHaveBeenCalled();
    });
});
