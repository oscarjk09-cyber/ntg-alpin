
const athletes = {
    // 2. KLASSE

    kari: {
        name: "Kári Freyr Orrason",
        group: "2. klasse",
        fisCode: "250506",
        seasons: {
            "2026/27": { SL: 78.17, GS: 96.91 }
        }
    },

    oliver: {
        name: "Oliver Hovde Vassbotten",
        group: "2. klasse",
        seasons: {
            "2026/27": { SL: 72.02, GS: 82.24 }
        }
    },

    iris: {
        name: "Iris Heidarsdottir",
        group: "2. klasse",
        seasons: {}
    },

    oscar: {
        name: "Oscar Johansson Krigstrøm",
        group: "2. klasse",
        seasons: {}
    },

    hulda: {
        name: "Hulda Arnarsdottir",
        group: "2. klasse",
        seasons: {}
    },

    nikolai: {
        name: "Nikolai Oppedal Berge",
        group: "2. klasse",
        seasons: {
            "2026/27": { SL: 108.03, GS: 116.60 }
        }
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
        }
    },

    arnor: {
        name: "Arnor Arnorsson",
        group: "3. klasse",
        fisCode: "250502",
        seasons: {
            "2024/25": { SL: 104.47, GS: 90.73 },
            "2025/26": { SL: 58.61, GS: 50.01 },
            "2026/27": { SL: 71.51, GS: 59.78 }
        }
    },

    christiane: {
        name: "Christiane Thorvik Furseth",
        group: "3. klasse",
        seasons: {}
    },

    mads: {
        name: "Mads Myrhaug",
        group: "3. klasse",
        fisCode: "423075",
        seasons: {
            "2026/27": { SL: 80.57, GS: 69.27 }
        }
    },

    oda: {
        name: "Oda Hystad Solberg",
        group: "3. klasse",
        fisCode: "426591",
        seasons: {}
    },

    andreasOvreseth: {
        name: "Andreas Øvreseth Strøm",
        group: "3. klasse",
        seasons: {}
    },

    herman: {
        name: "Herman Brudvik Sørensen",
        group: "3. klasse",
        seasons: {}
    },

    mathilde: {
        name: "Mathilde Liland Vik",
        group: "3. klasse",
        seasons: {}
    },

    // MEDTRENENDE

    ludvig: {
        name: "Ludvig Seterås Stinessen",
        group: "Medtrenende",
        seasons: {}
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
        seasons: {}
    },

    heine: {
        name: "Heine Moen",
        group: "Medtrenende",
        fisCode: "423066",
        seasons: {
            "2024/25": { SL: 55.36, GS: 69.25 },
            "2026/27": { SL: 50.90, GS: 59.54 }
        }
    },

    lauritz: {
        name: "Lauritz Kettermann",
        group: "Medtrenende",
        fisCode: "423065",
        seasons: {
            "2025/26": { SL: 46.47, GS: 66.58 },
            "2026/27": { SL: 54.02, GS: 72.76 }
        }
    }
};


// ELEMENTER

const select1 = document.getElementById("athlete1");
const select2 = document.getElementById("athlete2");
const discipline = document.getElementById("discipline");
const svg = document.getElementById("developmentChart");

const colors = ["#38bdf8", "#fb923c"];


// HENT POENG

let history = {};

async function loadHistory() {
    try {
        const res = await fetch("history.json", { cache: "no-store" });
        history = (await res.json()).athletes || {};
    } catch {
        history = {}; // siden fungerer fortsatt med de håndskrevne sesongene
    }
}

function formatDate(iso) {
    return new Date(iso).toLocaleDateString("nb-NO", {
        month: "short",
        year: "2-digit"
    });
}

// HENT POENG: automatiske målinger + gamle håndskrevne sesonger
function getResults(athlete, type) {
    const auto = (history[athlete.fisCode] || []).map(h => ({
        date: h.date,
        season: h.season,
        label: formatDate(h.date),
        value: h[type]
    }));

    // Håndskrevne sesonger brukes bare når vi ikke har automatiske data for samme sesong
    const covered = new Set(auto.map(h => h.season));

    const manual = Object.entries(athlete.seasons)
        .filter(([season]) => !covered.has(season))
        .map(([season, data]) => ({
            date: `20${season.slice(-2)}-04-01`, // plasseres på slutten av sesongen
            season,
            label: season,
            value: data[type]
        }));

    return [...manual, ...auto]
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

    // Tidspunkter på x-aksen (sortert på dato)
    const years = [...new Set(
        all.map(item => item.date)
    )].sort();

    // Tekst som vises under hvert tidspunkt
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


    // SESONGER
    
    years.forEach((year, i) => {
        html += `
            <text x="${x(i)}" y="310"
                text-anchor="middle"
                fill="#94a3b8"
                font-size="13">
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

        // Koble sammen alle målingene til utøveren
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

    document.getElementById("points1").textContent =
        resultsA.length
            ? resultsA[resultsA.length - 1].value.toFixed(2) +
              " FIS-poeng"
            : "Ingen registrerte poeng";

    document.getElementById("points2").textContent =
        resultsB.length
            ? resultsB[resultsB.length - 1].value.toFixed(2) +
              " FIS-poeng"
            : "Ingen registrerte poeng";

    const better = document.getElementById("better");
    const description = document.getElementById("improvementText");

    if (resultsA.length < 2 || resultsB.length < 2) {
        better.textContent = "Ikke tilgjengelig";
        description.textContent =
            "Krever minst to sesonger med poeng";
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
        "Basert på endring i FIS-poeng";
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