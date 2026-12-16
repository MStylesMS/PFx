/**
 * Chromium kiosk flags: default stays awake under video; opt-in yields the GPU.
 */

const WindowManager = require('../../lib/utils/window-manager');

describe('WindowManager chromium args', () => {
    const wm = new WindowManager(':0');

    test('keeps the renderer awake when a covered window should keep updating', () => {
        const args = wm.buildChromiumArgs({ url: 'http://localhost/' });
        expect(args).toEqual(expect.arrayContaining([
            '--disable-backgrounding-occluded-windows',
            '--disable-renderer-backgrounding',
            '--disable-background-timer-throttling'
        ]));
    });

    test('drops the keep-awake flags when the zone throttles an occluded window', () => {
        const args = wm.buildChromiumArgs({
            url: 'http://localhost/',
            throttleWhenOccluded: true
        });
        expect(args).not.toContain('--disable-backgrounding-occluded-windows');
        expect(args).not.toContain('--disable-renderer-backgrounding');
        expect(args).not.toContain('--disable-background-timer-throttling');
        expect(args).toContain('--kiosk');
        expect(args).toContain('--app=http://localhost/');
    });
});
