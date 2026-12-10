'use strict';

// Protocol details were reverse engineered from an HCI capture of the official app.
export default {
    name: 'Soundcore Life A3i', // model code: A3992
    pattern: /.*Soundcore Life A3i.*/i,
    modelCode: '3992',
    batteryDual: true,
    batteryCase: false,
    batteryMaxLevel: 5,
    ambientSoundControl: true,

    // Offsets into the body of the 01 01 state update packet
    stateBodyLength: 132,
    batteryOffset: 2,
    soundModesOffset: 116,
    // ambient mode, noise canceling mode, transparency mode, custom noise canceling
    soundModesFormat: 'basic',
    // Only ambient mode can be changed in the official app
    soundModeKeys: ['ambient-mode'],

    firmware: {
        version: {offset: 6, length: 5},
        version2: {offset: 11, length: 5},
    },
    serial: {offset: 16, length: 16},

    // Touch controls: 6 buttons of (enabled, action) bytes. For double and long press the
    // action byte holds the action for a single earbud in the high nibble and the normal one
    // in the low nibble; single press only uses the low nibble.
    buttons: {
        offset: 103,
        order: [
            'double-left', 'long-left', 'double-right', 'long-right',
            'single-left', 'single-right',
        ],
        // Actions the official app offers per press kind
        actions: {
            single: ['play-pause', 'next', 'previous', 'volume-up', 'volume-down'],
            double: ['play-pause', 'next', 'previous', 'volume-up', 'volume-down', 'ambient',
                'voice-assistant'],
            long: ['play-pause', 'next', 'previous', 'volume-up', 'volume-down', 'ambient',
                'voice-assistant'],
        },
    },
    ambientCycleOffset: 115,
    // A single mask for both TWS states, unlike the Liberty models
    ambientCycleFormat: 'single',

    // Equalizer block of the state packet: preset id and 10 bands per earbud. Set with 02 83.
    equalizer: {
        offset: 32,
        format: 'basic',
        hearId: false,
        freqs: [100, 200, 400, 800, 1600, 3200, 6400, 12800],
        range: 6,
    },

    albumArtIcon: 'earbuds',
    budsIcon: 'earbuds',
};
