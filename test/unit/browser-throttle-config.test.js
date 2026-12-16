/**
 * browser_throttle_when_occluded is opt-in and defaults off.
 */

const ConfigLoader = require('../../lib/core/config-loader');
const fs = require('fs').promises;

jest.mock('fs', () => ({
    promises: {
        readFile: jest.fn()
    }
}));

const GLOBAL = `
[global]
MQTT_SERVER=localhost
MQTT_PORT=1883
HEARTBEAT_TOPIC=Paradox/Devices
`;

describe('browser_throttle_when_occluded', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('defaults to false so a hidden page keeps updating', async () => {
        fs.readFile.mockResolvedValue(GLOBAL + `
[TestScreen]
DEVICE_TYPE=screen
DISPLAY=:0
BASE_TOPIC=Paradox/Room/TestScreen
`);
        const config = await ConfigLoader.load('test.ini');
        expect(config.devices.TestScreen.browserThrottleWhenOccluded).toBe(false);
    });

    test('turns on when the zone ini sets it true', async () => {
        fs.readFile.mockResolvedValue(GLOBAL + `
[TestScreen]
DEVICE_TYPE=screen
DISPLAY=:0
BASE_TOPIC=Paradox/Room/TestScreen
browser_throttle_when_occluded=true
`);
        const config = await ConfigLoader.load('test.ini');
        expect(config.devices.TestScreen.browserThrottleWhenOccluded).toBe(true);
    });
});
