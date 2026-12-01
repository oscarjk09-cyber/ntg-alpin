const athletes = {
    // 2. KLASSE

  kari: {
        name: "Kári Freyr Orrason",
        group: "2. klasse",
        fisCode: "250506",
        seasons: {
            "2026/27": { SL: 78.17, GS: 96.91 }
        },
        lists: [
            { season: "2025/26", list: 13, SL: 126.43, GS: 135.62 },
            { season: "2025/26", list: 14, SL: 124.60, GS: 135.62 },
            { season: "2025/26", list: 15, SL: 89.73, GS: 135.62 },
            { season: "2025/26", list: 16, SL: 89.73, GS: 135.62 },
            { season: "2025/26", list: 17, SL: 89.73, GS: 135.62 },
            { season: "2025/26", list: 18, SL: 89.73, GS: 122.71 },
            { season: "2025/26", list: 19, SL: 89.73, GS: 122.71 },
            { season: "2025/26", list: 20, SL: 89.73, GS: 122.71 },
            { season: "2025/26", list: 21, SL: 65.34, GS: 82.81 },
            { season: "2025/26", list: 22, SL: 65.34, GS: 82.81 },
            { season: "2026/27", list: 0, SL: 78.17, GS: 96.91 }
        ]
    },

    oliver: {
        name: "Oliver Hovde Vassbotten",
        group: "2. klasse",
        seasons: {
            "2026/27": { SL: 72.02, GS: 82.24 }
        },
        lists: [
            { season: "2025/26", list: 13, SL: 83.57, GS: 113.49 },
            { season: "2025/26", list: 14, SL: 83.57, GS: 113.49 },
            { season: "2025/26", list: 15, SL: 66.81, GS: 106.65 },
            { season: "2025/26", list: 16, SL: 66.81, GS: 106.65 },
            { season: "2025/26", list: 17, SL: 66.81, GS: 106.65 },
            { season: "2025/26", list: 18, SL: 62.88, GS: 69.70 },
            { season: "2025/26", list: 19, SL: 62.88, GS: 69.70 },
            { season: "2025/26", list: 20, SL: 62.88, GS: 69.70 },
            { season: "2025/26", list: 21, SL: 62.88, GS: 69.70 },
            { season: "2025/26", list: 22, SL: 62.88, GS: 69.70 },
            { season: "2026/27", list: 0, SL: 72.02, GS: 82.24 }
        ]
    },

   iris: {
        name: "Iris Heidarsdottir",
        group: "2. klasse",
        seasons: {},
        lists: [
            // SL: null = ingen poeng i denne listen ("---" hos FIS)
            { season: "2025/26", list: 13, SL: null, GS: 154.47 },
            { season: "2025/26", list: 14, SL: null, GS: 154.47 },
            { season: "2025/26", list: 15, SL: null, GS: 154.47 },
            { season: "2025/26", list: 16, SL: null, GS: 154.47 },
            { season: "2025/26", list: 17, SL: null, GS: 154.47 },
            { season: "2025/26", list: 18, SL: null, GS: 154.47 },
            { season: "2025/26", list: 19, SL: 134.98, GS: 154.47 },
            { season: "2025/26", list: 20, SL: 134.98, GS: 154.47 },
            { season: "2025/26", list: 21, SL: 134.98, GS: 103.16 },
            { season: "2025/26", list: 22, SL: 133.95, GS: 103.16 },
            { season: "2026/27", list: 0, SL: 140.92, GS: 128.06 }
        ]
    },
    oscar: {
        name: "Oscar Johansson Krigstrøm",
        group: "2. klasse",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 105.04, GS: 106.04 },
            { season: "2025/26", list: 14, SL: 105.04, GS: 106.04 },
            { season: "2025/26", list: 15, SL: 83.18, GS: 99.48 },
            { season: "2025/26", list: 16, SL: 83.18, GS: 99.48 },
            { season: "2025/26", list: 17, SL: 83.18, GS: 99.48 },
            { season: "2025/26", list: 18, SL: 83.18, GS: 96.43 },
            { season: "2025/26", list: 19, SL: 83.18, GS: 96.43 },
            { season: "2025/26", list: 20, SL: 83.18, GS: 96.43 },
            { season: "2025/26", list: 21, SL: 83.18, GS: 92.10 },
            { season: "2025/26", list: 22, SL: 83.18, GS: 92.10 },
            { season: "2026/27", list: 0, SL: 91.14, GS: 100.83 }
        ]
    },

    hulda: {
        name: "Hulda Arnarsdottir",
        group: "2. klasse",
        seasons: {},
        lists: [
            // GS: null = ingen poeng ("---" hos FIS)
            { season: "2025/26", list: 13, SL: 205.06, GS: null },
            { season: "2025/26", list: 14, SL: 205.06, GS: null },
            { season: "2025/26", list: 15, SL: 205.06, GS: null },
            { season: "2025/26", list: 16, SL: 205.06, GS: null },
            { season: "2025/26", list: 17, SL: 205.06, GS: null },
            { season: "2025/26", list: 18, SL: 205.06, GS: null },
            { season: "2025/26", list: 19, SL: 205.06, GS: null },
            { season: "2025/26", list: 20, SL: 205.06, GS: null },
            { season: "2025/26", list: 21, SL: 205.06, GS: null },
            { season: "2025/26", list: 22, SL: 205.06, GS: null },
            { season: "2026/27", list: 0, SL: 257.59, GS: null }
        ]
    },

    nikolai: {
        name: "Nikolai Oppedal Berge",
        group: "2. klasse",
        seasons: {
            "2026/27": { SL: 108.03, GS: 116.60 }
        },
        lists: [
            { season: "2025/26", list: 13, SL: 133.39, GS: 156.91 },
            { season: "2025/26", list: 14, SL: 133.39, GS: 156.91 },
            { season: "2025/26", list: 15, SL: 110.11, GS: 113.18 },
            { season: "2025/26", list: 16, SL: 110.11, GS: 113.18 },
            { season: "2025/26", list: 17, SL: 110.11, GS: 113.18 },
            { season: "2025/26", list: 18, SL: 106.48, GS: 106.71 },
            { season: "2025/26", list: 19, SL: 106.48, GS: 106.71 },
            { season: "2025/26", list: 20, SL: 106.48, GS: 106.71 },
            { season: "2025/26", list: 21, SL: 99.96, GS: 106.71 },
            { season: "2025/26", list: 22, SL: 99.96, GS: 106.71 },
            { season: "2026/27", list: 0, SL: 108.03, GS: 116.60 }
        ]
    },

    // 3. KLASSE

   teodor: {
        name: "Teodor Aarnes",
        group: "3. klasse",
        fisCode: "423078",
        seasons: {
            "2024/25": { SL: 126.46, GS: 194.15 },
            "2025/26": { SL: 100.91, GS: 108.67 },
            "2026/27": { SL: 113.29, GS: 117.95 }
        },
        lists: [
            { season: "2025/26", list: 13, SL: 126.46, GS: 132.21 },
            { season: "2025/26", list: 14, SL: 126.46, GS: 132.21 },
            { season: "2025/26", list: 15, SL: 106.49, GS: 108.67 },
            { season: "2025/26", list: 16, SL: 106.49, GS: 108.67 },
            { season: "2025/26", list: 17, SL: 106.49, GS: 108.67 },
            { season: "2025/26", list: 18, SL: 100.91, GS: 108.67 },
            { season: "2025/26", list: 19, SL: 100.91, GS: 108.67 },
            { season: "2025/26", list: 20, SL: 100.91, GS: 108.67 },
            { season: "2025/26", list: 21, SL: 100.91, GS: 108.67 },
            { season: "2025/26", list: 22, SL: 100.91, GS: 108.67 },
            { season: "2026/27", list: 0, SL: 113.29, GS: 117.95 }
        ]
    },

    arnor: {
        name: "Arnor Arnorsson",
        group: "3. klasse",
        fisCode: "250502",
        seasons: {
            "2024/25": { SL: 104.47, GS: 90.73 },
            "2025/26": { SL: 58.61, GS: 50.01 },
            "2026/27": { SL: 71.51, GS: 59.78 }
        },
        lists: [
            { season: "2025/26", list: 13, SL: 66.78, GS: 77.36 },
            { season: "2025/26", list: 14, SL: 66.78, GS: 77.36 },
            { season: "2025/26", list: 15, SL: 66.78, GS: 69.21 },
            { season: "2025/26", list: 16, SL: 66.78, GS: 69.21 },
            { season: "2025/26", list: 17, SL: 66.78, GS: 56.85 },
            { season: "2025/26", list: 18, SL: 66.78, GS: 56.85 },
            { season: "2025/26", list: 19, SL: 66.78, GS: 56.85 },
            { season: "2025/26", list: 20, SL: 66.78, GS: 56.85 },
            { season: "2025/26", list: 21, SL: 58.61, GS: 50.01 },
            { season: "2025/26", list: 22, SL: 58.61, GS: 50.01 },
            { season: "2026/27", list: 0, SL: 71.51, GS: 59.78 }
        ]
    },

  christiane: {
        name: "Christiane Thorvik Furseth",
        group: "3. klasse",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 61.14, GS: 66.71 },
            { season: "2025/26", list: 14, SL: 61.14, GS: 66.71 },
            { season: "2025/26", list: 15, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 16, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 17, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 18, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 19, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 20, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 21, SL: 56.29, GS: 66.71 },
            { season: "2025/26", list: 22, SL: 56.29, GS: 66.71 },
            { season: "2026/27", list: 0, SL: 67.22, GS: 76.16 }
        ]
    },

    mads: {
        name: "Mads Myrhaug",
        group: "3. klasse",
        fisCode: "423075",
        seasons: {
            "2026/27": { SL: 80.57, GS: 69.27 }
        },
        // Én rad per FIS-liste. list: 0 = Base List.
        lists: [
            { season: "2025/26", list: 13, SL: 105.54, GS: 83.84 },
            { season: "2025/26", list: 14, SL: 105.54, GS: 83.84 },
            { season: "2025/26", list: 15, SL: 93.39, GS: 76.12 },
            { season: "2025/26", list: 16, SL: 93.39, GS: 72.74 },
            { season: "2025/26", list: 17, SL: 85.02, GS: 65.49 },
            { season: "2025/26", list: 18, SL: 81.67, GS: 59.78 },
            { season: "2025/26", list: 19, SL: 81.67, GS: 59.78 },
            { season: "2025/26", list: 20, SL: 81.67, GS: 59.78 },
            { season: "2025/26", list: 21, SL: 73.76, GS: 59.78 },
            { season: "2025/26", list: 22, SL: 73.76, GS: 59.78 },
            { season: "2026/27", list: 0, SL: 80.57, GS: 69.27 }
        ]
    },

    oda: {
        name: "Oda Hystad Solberg",
        group: "3. klasse",
        fisCode: "426591",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 139.53, GS: 143.42 },
            { season: "2025/26", list: 14, SL: 139.53, GS: 143.42 },
            { season: "2025/26", list: 15, SL: 117.49, GS: 118.31 },
            { season: "2025/26", list: 16, SL: 117.49, GS: 118.31 },
            { season: "2025/26", list: 17, SL: 117.49, GS: 118.31 },
            { season: "2025/26", list: 18, SL: 117.49, GS: 118.31 },
            { season: "2025/26", list: 19, SL: 113.79, GS: 113.01 },
            { season: "2025/26", list: 20, SL: 113.79, GS: 113.01 },
            { season: "2025/26", list: 21, SL: 104.75, GS: 107.71 },
            { season: "2025/26", list: 22, SL: 104.75, GS: 107.71 },
            { season: "2026/27", list: 0, SL: 115.95, GS: 117.08 }
        ]
    },

  andreasOvreseth: {
        name: "Andreas Øvreseth Strøm",
        group: "3. klasse",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 119.87, GS: 112.91 },
            { season: "2025/26", list: 14, SL: 119.87, GS: 112.91 },
            { season: "2025/26", list: 15, SL: 118.22, GS: 111.47 },
            { season: "2025/26", list: 16, SL: 118.22, GS: 111.47 },
            { season: "2025/26", list: 17, SL: 118.22, GS: 111.47 },
            { season: "2025/26", list: 18, SL: 116.43, GS: 111.47 },
            { season: "2025/26", list: 19, SL: 116.43, GS: 111.47 },
            { season: "2025/26", list: 20, SL: 116.43, GS: 111.47 },
            { season: "2025/26", list: 21, SL: 114.30, GS: 107.62 },
            { season: "2025/26", list: 22, SL: 114.30, GS: 107.62 },
            { season: "2026/27", list: 0, SL: 121.29, GS: 116.61 }
        ]
    },

    herman: {
        name: "Herman Brudvik Sørensen",
        group: "3. klasse",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 126.89, GS: 119.06 },
            { season: "2025/26", list: 14, SL: 117.59, GS: 119.06 },
            { season: "2025/26", list: 15, SL: 103.92, GS: 116.32 },
            { season: "2025/26", list: 16, SL: 103.92, GS: 116.32 },
            { season: "2025/26", list: 17, SL: 103.92, GS: 116.32 },
            { season: "2025/26", list: 18, SL: 97.12, GS: 111.14 },
            { season: "2025/26", list: 19, SL: 97.12, GS: 111.14 },
            { season: "2025/26", list: 20, SL: 97.12, GS: 111.14 },
            { season: "2025/26", list: 21, SL: 83.19, GS: 66.83 },
            { season: "2025/26", list: 22, SL: 83.19, GS: 66.83 },
            { season: "2026/27", list: 0, SL: 94.68, GS: 82.09 }
        ]
    },

  mathilde: {
        name: "Mathilde Liland Vik",
        group: "3. klasse",
        seasons: {},
        lists: [
            { season: "2025/26", list: 13, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 14, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 15, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 16, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 17, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 18, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 19, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 20, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 21, SL: 113.11, GS: 79.70 },
            { season: "2025/26", list: 22, SL: 113.11, GS: 79.70 },
            { season: "2026/27", list: 0, SL: 153.61, GS: 97.09 }
        ]
    },

    // MEDTRENENDE

    ludvig: {
        name: "Ludvig Seterås Stinessen",
        group: "Medtrenende",
        seasons: {},
        // Liste 1 i hver sesong og Base List 2024 mangler (ikke på skjermbildene)
        lists: [
            { season: "2023/24", list: 2, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 3, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 4, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 5, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 6, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 7, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 8, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 9, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 10, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 11, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 12, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 13, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 14, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 15, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 16, SL: 97.91, GS: 88.88 },
            { season: "2023/24", list: 17, SL: 97.91, GS: 85.28 },
            { season: "2023/24", list: 18, SL: 97.91, GS: 85.28 },
            { season: "2023/24", list: 19, SL: 97.91, GS: 85.28 },
            { season: "2023/24", list: 20, SL: 97.91, GS: 85.28 },
            { season: "2023/24", list: 21, SL: 97.91, GS: 85.28 },
            { season: "2023/24", list: 22, SL: 97.91, GS: 85.28 },
            { season: "2024/25", list: 0, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 2, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 3, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 4, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 5, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 6, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 7, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 8, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 9, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 10, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 11, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 12, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 13, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 14, SL: 146.87, GS: 85.28 },
            { season: "2024/25", list: 15, SL: 100.66, GS: 85.28 },
            { season: "2024/25", list: 16, SL: 100.66, GS: 85.28 },
            { season: "2024/25", list: 17, SL: 91.09, GS: 85.28 },
            { season: "2024/25", list: 18, SL: 91.09, GS: 85.28 },
            { season: "2024/25", list: 19, SL: 88.44, GS: 85.16 },
            { season: "2024/25", list: 20, SL: 88.44, GS: 85.16 },
            { season: "2024/25", list: 21, SL: 88.44, GS: 85.16 },
            { season: "2024/25", list: 22, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 0, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 2, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 3, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 4, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 5, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 6, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 7, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 8, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 9, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 10, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 11, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 12, SL: 88.44, GS: 85.16 },
            { season: "2025/26", list: 13, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 14, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 15, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 16, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 17, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 18, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 19, SL: 84.84, GS: 85.16 },
            { season: "2025/26", list: 20, SL: 74.97, GS: 76.85 },
            { season: "2025/26", list: 21, SL: 74.97, GS: 66.81 },
            { season: "2025/26", list: 22, SL: 74.97, GS: 66.81 },
            { season: "2026/27", list: 0, SL: 82.32, GS: 80.22 }
        ]
    },

    mari: {
        name: "Mari Trillhus",
        group: "Medtrenende",
        seasons: {}
    },

  mathea: {
        name: "Mathea Trillhus",
        group: "Medtrenende",
        fisCode: "426528",
        seasons: {},
        // Liste 1 i hver sesong og Base List 2024 mangler (ikke på skjermbildene)
        lists: [
            { season: "2023/24", list: 2, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 3, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 4, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 5, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 6, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 7, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 8, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 9, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 10, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 11, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 12, SL: 92.95, GS: 94.49 },
            { season: "2023/24", list: 13, SL: 92.95, GS: 56.62 },
            { season: "2023/24", list: 14, SL: 77.31, GS: 56.62 },
            { season: "2023/24", list: 15, SL: 69.27, GS: 56.62 },
            { season: "2023/24", list: 16, SL: 69.27, GS: 56.62 },
            { season: "2023/24", list: 17, SL: 63.77, GS: 56.62 },
            { season: "2023/24", list: 18, SL: 60.83, GS: 56.62 },
            { season: "2023/24", list: 19, SL: 58.72, GS: 52.16 },
            { season: "2023/24", list: 20, SL: 58.72, GS: 47.28 },
            { season: "2023/24", list: 21, SL: 58.72, GS: 47.28 },
            { season: "2023/24", list: 22, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 0, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 2, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 3, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 4, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 5, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 6, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 7, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 8, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 9, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 10, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 11, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 12, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 13, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 14, SL: 58.72, GS: 47.28 },
            { season: "2024/25", list: 15, SL: 54.09, GS: 35.33 },
            { season: "2024/25", list: 16, SL: 50.77, GS: 32.26 },
            { season: "2024/25", list: 17, SL: 50.77, GS: 31.52 },
            { season: "2024/25", list: 18, SL: 50.77, GS: 31.52 },
            { season: "2024/25", list: 19, SL: 48.94, GS: 31.52 },
            { season: "2024/25", list: 20, SL: 48.94, GS: 31.52 },
            { season: "2024/25", list: 21, SL: 48.94, GS: 31.52 },
            { season: "2024/25", list: 22, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 0, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 2, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 3, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 4, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 5, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 6, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 7, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 8, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 9, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 10, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 11, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 12, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 13, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 14, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 15, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 16, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 17, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 18, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 19, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 20, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 21, SL: 48.94, GS: 31.52 },
            { season: "2025/26", list: 22, SL: 48.94, GS: 31.52 },
            { season: "2026/27", list: 0, SL: 53.83, GS: 34.67 }
        ]
    },
  heine: {
        name: "Heine Moen",
        group: "Medtrenende",
        fisCode: "423066",
        seasons: {
            "2024/25": { SL: 55.36, GS: 69.25 },
            "2026/27": { SL: 50.90, GS: 59.54 }
        },
        // Liste 1 i hver sesong og Base List 2025 mangler (ikke på skjermbildene)
        lists: [
            { season: "2024/25", list: 2, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 3, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 4, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 5, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 6, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 7, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 8, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 9, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 10, SL: 94.22, GS: 105.61 },
            { season: "2024/25", list: 11, SL: 88.84, GS: 105.61 },
            { season: "2024/25", list: 12, SL: 88.84, GS: 105.61 },
            { season: "2024/25", list: 13, SL: 64.30, GS: 81.60 },
            { season: "2024/25", list: 14, SL: 64.30, GS: 81.60 },
            { season: "2024/25", list: 15, SL: 61.20, GS: 81.60 },
            { season: "2024/25", list: 16, SL: 61.20, GS: 81.60 },
            { season: "2024/25", list: 17, SL: 61.20, GS: 81.60 },
            { season: "2024/25", list: 18, SL: 60.93, GS: 73.72 },
            { season: "2024/25", list: 19, SL: 60.93, GS: 73.72 },
            { season: "2024/25", list: 20, SL: 55.36, GS: 69.25 },
            { season: "2024/25", list: 21, SL: 55.36, GS: 69.25 },
            { season: "2024/25", list: 22, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 0, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 2, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 3, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 4, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 5, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 6, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 7, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 8, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 9, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 10, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 11, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 12, SL: 55.36, GS: 69.25 },
            { season: "2025/26", list: 13, SL: 47.92, GS: 55.51 },
            { season: "2025/26", list: 14, SL: 47.92, GS: 55.51 },
            { season: "2025/26", list: 15, SL: 47.92, GS: 53.77 },
            { season: "2025/26", list: 16, SL: 47.92, GS: 53.77 },
            { season: "2025/26", list: 17, SL: 47.92, GS: 53.77 },
            { season: "2025/26", list: 18, SL: 44.84, GS: 53.77 },
            { season: "2025/26", list: 19, SL: 44.03, GS: 53.77 },
            { season: "2025/26", list: 20, SL: 44.03, GS: 53.77 },
            { season: "2025/26", list: 21, SL: 44.03, GS: 50.79 },
            { season: "2025/26", list: 22, SL: 44.03, GS: 50.79 },
            { season: "2026/27", list: 0, SL: 50.90, GS: 59.54 }
        ]
    },

    lauritz: {
        name: "Lauritz Kettermann",
        group: "Medtrenende",
        fisCode: "423065",
        seasons: {
            "2025/26": { SL: 46.47, GS: 66.58 },
            "2026/27": { SL: 54.02, GS: 72.76 }
        },
        // Liste 1 i hver sesong og Base List 2025 mangler (ikke på skjermbildene)
        lists: [
            { season: "2024/25", list: 2, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 3, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 4, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 5, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 6, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 7, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 8, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 9, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 10, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 11, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 12, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 13, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 14, SL: 79.21, GS: 73.96 },
            { season: "2024/25", list: 15, SL: 71.37, GS: 73.96 },
            { season: "2024/25", list: 16, SL: 71.37, GS: 73.96 },
            { season: "2024/25", list: 17, SL: 60.22, GS: 73.96 },
            { season: "2024/25", list: 18, SL: 57.51, GS: 73.38 },
            { season: "2024/25", list: 19, SL: 57.51, GS: 73.38 },
            { season: "2024/25", list: 20, SL: 57.51, GS: 68.78 },
            { season: "2024/25", list: 21, SL: 57.51, GS: 68.78 },
            { season: "2024/25", list: 22, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 0, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 2, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 3, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 4, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 5, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 6, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 7, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 8, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 9, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 10, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 11, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 12, SL: 57.51, GS: 68.78 },
            { season: "2025/26", list: 13, SL: 53.07, GS: 68.78 },
            { season: "2025/26", list: 14, SL: 53.07, GS: 68.78 },
            { season: "2025/26", list: 15, SL: 53.07, GS: 68.78 },
            { season: "2025/26", list: 16, SL: 53.07, GS: 68.78 },
            { season: "2025/26", list: 17, SL: 52.01, GS: 68.78 },
            { season: "2025/26", list: 18, SL: 46.47, GS: 66.58 },
            { season: "2025/26", list: 19, SL: 46.47, GS: 66.58 },
            { season: "2025/26", list: 20, SL: 46.47, GS: 65.39 },
            { season: "2025/26", list: 21, SL: 46.47, GS: 65.39 },
            { season: "2025/26", list: 22, SL: 46.47, GS: 65.39 },
            { season: "2026/27", list: 0, SL: 54.02, GS: 72.76 }
        ]
    }
};


// ELEMENTER

const select1 = document.getElementById("athlete1");
const select2 = document.getElementById("athlete2");
const discipline = document.getElementById("discipline");
const svg = document.getElementById("developmentChart");

const colors = ["#38bdf8", "#fb923c"];


// POENG FRA history.json (valgfritt, fylles av oppdateringsskriptet)

let history = {};

async function loadHistory() {
    try {
        const res = await fetch("history.json", { cache: "no-store" });
        history = (await res.json()).athletes || {};
    } catch {
        history = {}; // fungerer fortsatt med listene i denne filen
    }
}


// HENT POENG
// Hvert punkt = én FIS-liste. Lister fra "lists" og history.json slås sammen.
// Gamle sesongtall ("seasons") brukes bare hvis utøveren ikke har noen lister.

function getResults(athlete, type) {
    const merged = new Map();

    const add = entry => {
        merged.set(`${entry.season}-${entry.list}`, entry);
    };

    (athlete.lists || []).forEach(add);
    (history[athlete.fisCode] || []).forEach(add);

    let items;

    if (merged.size) {
        items = [...merged.values()].map(h => ({
            // "date" er en sorteringsnøkkel: sesong + listenummer
            date: `${h.season}-${String(h.list).padStart(2, "0")}`,
            label: h.list === 0
                ? `Base ${h.season.slice(2)}`
                : `L${h.list} ${h.season.slice(2)}`,
            value: h[type]
        }));
    } else {
        items = Object.entries(athlete.seasons).map(([season, data]) => ({
            date: `${season}-99`,
            label: season,
            value: data[type]
        }));
    }

    return items
        .filter(item =>
            Number.isFinite(item.value) &&
            item.value > 0 &&
            item.value < 999.99
        )
        .sort((a, b) => a.date.localeCompare(b.date));
}


// FYLL UT VELGERNE

function populateSelectors() {
    const entries = Object.entries(athletes);

    const sorted = entries.sort((a, b) =>
        a[1].name.localeCompare(b[1].name, "no")
    );

    select1.innerHTML = "";
    select2.innerHTML = "";

    sorted.forEach(([id, athlete]) => {
        const option1 = document.createElement("option");
        option1.value = id;
        option1.textContent = athlete.name;

        const option2 = option1.cloneNode(true);

        select1.appendChild(option1);
        select2.appendChild(option2);
    });

    select1.value = "oscar";
    select2.value = "aina";

    // Aina er ikke med i denne databasen.
    // Velg første tilgjengelige utøver i stedet.
    if (!select2.value) {
        select2.selectedIndex = 1;
    }

    document.getElementById("totalAthletes").textContent =
        entries.length;
}


// TEGN GRAF

function drawChart() {
    const a = athletes[select1.value];
    const b = athletes[select2.value];
    const type = discipline.value;

    if (!a || !b) return;

    const resultsA = getResults(a, type);
    const resultsB = getResults(b, type);

    const all = [...resultsA, ...resultsB];

    let html = "";

    if (all.length === 0) {
        svg.innerHTML = `
            <text x="450" y="165"
                text-anchor="middle"
                fill="#94a3b8"
                font-size="17">
                Ingen registrerte FIS-poeng
            </text>
        `;

        updateStats(a, b, type);
        return;
    }

    // Hver FIS-liste = ett punkt på x-aksen (sortert)
    const years = [...new Set(
        all.map(item => item.date)
    )].sort();

    // Teksten som vises under hver liste
    const labelOf = Object.fromEntries(
        all.map(item => [item.date, item.label])
    );

    const values = all.map(item => item.value);

    const min = Math.max(
        0,
        Math.floor(Math.min(...values) / 10) * 10 - 10
    );

    const max = Math.ceil(
        Math.max(...values) / 10
    ) * 10 + 10;

    const left = 75;
    const right = 870;
    const top = 35;
    const bottom = 275;

    const x = index =>
        years.length === 1
            ? (left + right) / 2
            : left + index * (right - left) / (years.length - 1);

    const y = value =>
        bottom - (value - min) /
        (max - min || 1) *
        (bottom - top);


    // RUTENETT

    for (let i = 0; i <= 4; i++) {
        const value = min + (max - min) * i / 4;
        const yy = y(value);

        html += `
            <line x1="${left}" y1="${yy}"
                x2="${right}" y2="${yy}"
                stroke="#263449"
                stroke-dasharray="4 5"/>

            <text x="5" y="${yy + 4}"
                fill="#94a3b8"
                font-size="12">
                ${Math.round(value)}
            </text>
        `;
    }


    // LISTER (x-aksen)

    const axisFont = years.length > 8 ? 10 : 13;

    years.forEach((year, i) => {
        html += `
            <text x="${x(i)}" y="310"
                text-anchor="middle"
                fill="#94a3b8"
                font-size="${axisFont}">
                ${labelOf[year]}
            </text>
        `;
    });


    // TEGN LINJER OG PUNKTER

    function drawLine(results, color) {
        if (!results.length) return "";

        let result = "";

        const coordinates = results.map(item => ({
            x: x(years.indexOf(item.date)),
            y: y(item.value),
            value: item.value
        }));

        // Koble sammen alle listene til utøveren
        coordinates.forEach((point, i) => {
            if (i === 0) return;

            const previous = coordinates[i - 1];

            result += `
                <line
                    x1="${previous.x}"
                    y1="${previous.y}"
                    x2="${point.x}"
                    y2="${point.y}"
                    stroke="${color}"
                    stroke-width="4"
                    stroke-linecap="round"
                />
            `;
        });

        coordinates.forEach(point => {
            result += `
                <circle
                    cx="${point.x}"
                    cy="${point.y}"
                    r="7"
                    fill="${color}"
                    stroke="#111a2a"
                    stroke-width="3"
                />

                <text
                    x="${point.x}"
                    y="${point.y - 15}"
                    text-anchor="middle"
                    fill="white"
                    font-size="12"
                    font-weight="bold">
                    ${point.value.toFixed(2)}
                </text>
            `;
        });

        return result;
    }

    html += drawLine(resultsA, colors[0]);
    html += drawLine(resultsB, colors[1]);

    svg.innerHTML = html;

    updateStats(a, b, type);
}


// OPPDATER STATISTIKK

function updateStats(a, b, type) {
    const resultsA = getResults(a, type);
    const resultsB = getResults(b, type);

    document.getElementById("name1").textContent = a.name;
    document.getElementById("name2").textContent = b.name;

    const latestText = results =>
        results.length
            ? results[results.length - 1].value.toFixed(2) +
              " FIS-poeng (" +
              results[results.length - 1].label + ")"
            : "Ingen registrerte poeng";

    document.getElementById("points1").textContent =
        latestText(resultsA);

    document.getElementById("points2").textContent =
        latestText(resultsB);

    const better = document.getElementById("better");
    const description = document.getElementById("improvementText");

    if (resultsA.length < 2 || resultsB.length < 2) {
        better.textContent = "Ikke tilgjengelig";
        description.textContent =
            "Krever minst to lister med poeng";
        return;
    }

    const improvementA =
        resultsA[0].value -
        resultsA[resultsA.length - 1].value;

    const improvementB =
        resultsB[0].value -
        resultsB[resultsB.length - 1].value;

    if (improvementA > improvementB) {
        better.textContent = a.name;
    } else if (improvementB > improvementA) {
        better.textContent = b.name;
    } else {
        better.textContent = "Lik utvikling";
    }

    description.textContent =
        "Endring i FIS-poeng fra første til siste registrerte liste";
}


// UTØVEROVERSIKT

function renderAthleteList(filter = "") {
    const container = document.getElementById("athleteList");

    container.innerHTML = "";

    const groups = [
        "2. klasse",
        "3. klasse",
        "Medtrenende"
    ];

    groups.forEach(group => {
        const filtered = Object.entries(athletes).filter(
            ([id, athlete]) =>
                athlete.group === group &&
                athlete.name.toLowerCase().includes(
                    filter.toLowerCase()
                )
        );

        if (!filtered.length) return;

        const heading = document.createElement("h3");
        heading.className = "group-heading";
        heading.textContent = group;

        container.appendChild(heading);

        filtered.forEach(([id, athlete]) => {
            const card = document.createElement("div");
            card.className = "athlete-card";

            const name = document.createElement("strong");
            name.textContent = athlete.name;

            const label = document.createElement("span");
            label.textContent = athlete.group;

            const button = document.createElement("button");
            button.textContent = "Sammenlign →";

            button.addEventListener("click", () => {
                select1.value = id;
                drawChart();

                document.getElementById("compare")
                    .scrollIntoView({
                        behavior: "smooth"
                    });
            });

            card.appendChild(name);
            card.appendChild(label);
            card.appendChild(button);

            container.appendChild(card);
        });
    });
}


// SØK

document.getElementById("athleteSearch")
    .addEventListener("input", event => {
        renderAthleteList(event.target.value);
    });


// HENDELSER

select1.addEventListener("change", drawChart);
select2.addEventListener("change", drawChart);
discipline.addEventListener("change", drawChart);


// START

async function init() {
    await loadHistory();
    populateSelectors();
    renderAthleteList();
    drawChart();
}

init();
