const app = document.getElementById("app");

// Safely display text from project data.
function esc(value) {
    return String(value == null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Load saved project progress.
function load(id) {
    try {
        var saved = JSON.parse(localStorage.getItem("buildit:" + id));

        if (!saved || typeof saved !== "object") {
            return { step: 0, done: [] };
        }

        return {
            step: Number.isInteger(saved.step) ? saved.step : 0,
            done: Array.isArray(saved.done) ?
                saved.done.filter(Number.isInteger) : []
        };
    } catch (error) {
        return { step: 0, done: [] };
    }
}

// Save project progress.
function save(id, state) {
    try {
        localStorage.setItem("buildit:" + id, JSON.stringify(state));
    } catch (error) {
        console.warn("Could not save progress:", error);
    }
}

// Project card.
function card(p) {
    return `
    <article class="card">
        <div class="thumb">${esc(p.icon)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="mute">
            ${p.parts.map(esc).join(", ")}
        </p>
        <a class="btn primary" href="#project/${encodeURIComponent(p.id)}">
            View project →
        </a>
    </article>`;
}


// ==========================================
// HOME PAGE
// ==========================================

function home() {
    app.innerHTML = `
    <section class="hero">
        <div>
            <p class="mute">ENGINEERING PROJECT / 001</p>

            <h1>THE SMART<br>BLIND STICK</h1>

            <p class="mute">
                A practical engineering project combining ESP32,
                sensors, GPS and AI to develop an obstacle-alert
                system for visually impaired users.
            </p>

            <div class="row">
                <a class="btn primary" href="#project/blind-stick">
                    Explore the build →
                </a>
            </div>

            <p class="mute">
                ESP32 · IoT · Embedded Systems · AI
            </p>
        </div>

        <div class="hero-visual">
            <div class="thumb hero-icon">🦯</div>
            <p class="mute">PROJECT 001 / HARDWARE + SOFTWARE</p>
        </div>
    </section>

    <section class="intro-section">
        <p class="mute">ABOUT THE PROJECT</p>
        <h2>Technology with a purpose.</h2>

        <p>
            Understand the components, connections, programming
            and integration behind the Smart Blind Stick.
            Follow the complete build process from the first
            component to the final prototype.
        </p>
    </section>

    <section class="project-section">
        <p class="mute">THE BUILD PROCESS</p>
        <h2>From components to prototype.</h2>

        <div class="grid">
            <article class="card">
                <h3>01 / Components</h3>
                <p>
                    Understand every sensor, module and electronic component.
                </p>
            </article>

            <article class="card">
                <h3>02 / Connections</h3>
                <p>
                    Explore the circuit and understand how the hardware connects.
                </p>
            </article>

            <article class="card">
                <h3>03 / Programming</h3>
                <p>
                    Work through ESP32 code, Python software and AI integration.
                </p>
            </article>

            <article class="card">
                <h3>04 / Testing</h3>
                <p>
                    Understand testing, troubleshooting and final demonstration.
                </p>
            </article>
        </div>
    </section>

    <section class="disclaimer">
        <p>
            <b>Note:</b> The Smart Blind Stick is an educational prototype,
            not a certified mobility aid or replacement for a white cane.
        </p>
    </section>
    `;
}


// ==========================================
// PROJECT ARCHIVE
// ==========================================

function explore() {
    var p = PROJECTS.find(function(project) {
        return project.id === "blind-stick";
    });

    if (!p) {
        app.innerHTML = "<h1>Project not found</h1>";
        return;
    }

    app.innerHTML = `
    <p class="mute">ENGINEERING PROJECT / 001</p>

    <h1>Project archive</h1>

    <p class="mute">
        Explore the Smart Blind Stick documentation.
    </p>

    <div class="grid">
        ${card(p)}
    </div>
    `;
}


// ==========================================
// CONNECTION TABLE
// ==========================================

function table(p) {
    return `
    <table>
        ${p.wires.map(function(w, i) {
            return `
            <tr id="w${i}">
                <td><b>${esc(w[0])}</b></td>
                <td>${esc(w[1])}</td>
            </tr>`;
        }).join("")}
    </table>`;
}


// ==========================================
// PROJECT VISUALS
// ==========================================

function visual(p, s) {

    if (s.show === "parts") {
        return `
        <div class="grid">
            ${p.components.map(function(c) {
                return `
                <div class="card">
                    <div class="thumb">${esc(c[0])}</div>
                    <b>${esc(c[1])}</b>
                    <p>${esc(c[2])}</p>
                    <small class="mute">${esc(c[3])}</small>
                </div>`;
            }).join("")}
        </div>`;
    }

    if (s.show === "table") {
        return table(p);
    }

    if (s.show === "circuit") {
        var n = p.wires.length;

        return `
        <svg
            viewBox="0 0 400 ${n * 50}"
            width="100%"
            style="max-width:520px"
        >
            ${p.wires.map(function(w, i) {
                return `
                <g
                    data-i="${i}"
                    tabindex="0"
                    role="button"
                    style="cursor:pointer"
                >
                    <path
                        d="M150 ${i * 50 + 25}H260"
                        stroke="#b58b68"
                        stroke-width="2"
                    />

                    <rect
                        x="2"
                        y="${i * 50 + 6}"
                        width="148"
                        height="38"
                        rx="4"
                        fill="#211a1a"
                        stroke="#89515a"
                    />

                    <text
                        x="76"
                        y="${i * 50 + 30}"
                        text-anchor="middle"
                        fill="#e9dfd0"
                        font-size="14"
                    >
                        ${esc(w[0])}
                    </text>
                </g>`;
            }).join("")}

            <rect
                x="260"
                y="5"
                width="130"
                height="${n * 50 - 10}"
                rx="5"
                fill="#382027"
            />

            <text
                x="325"
                y="${n * 25}"
                text-anchor="middle"
                fill="#fff"
            >
                ESP32
            </text>
        </svg>

        ${table(p)}
        `;
    }

    return `
    <div
        class="flow"
        role="img"
        aria-label="Diagram: ${s.flow.map(esc).join(", ")}"
    >
        ${s.flow.map(function(f) {
            return `<b>${esc(f)}</b>`;
        }).join("<i>→</i>")}
    </div>`;
}


// ==========================================
// PROJECT DOCUMENTATION
// ==========================================

function project(id) {
    var p = PROJECTS.find(function(x) {
        return x.id === id;
    });

    if (!p || p.id !== "blind-stick") {
        location.hash = "#home";
        return;
    }

    if (!p.steps) {
        app.innerHTML = `
            <h1>${esc(p.title)}</h1>

            <p>
                Planned components:
                ${p.parts.map(esc).join(", ")}.
            </p>

            <a class="btn" href="#home">
                Back to home
            </a>
        `;
        return;
    }

    var st = load(id);

    st.step = Math.max(
        0,
        Math.min(st.step, p.steps.length - 1)
    );

    var i = st.step;
    var s = p.steps[i];
    var done = st.done.includes(i);

    app.innerHTML = `
    <div class="tutorial-heading">

        <p class="mute">
            PROJECT DOCUMENTATION / ${esc(id.toUpperCase())}
        </p>

        <h1>${esc(p.title)}</h1>

        <progress
            max="${p.steps.length}"
            value="${st.done.length}"
        ></progress>

        <p class="mute">
            ${st.done.length} of ${p.steps.length} sections completed
        </p>

    </div>

    <div class="layout">

        <aside>
            <p class="mute">BUILD GUIDE</p>

            ${p.steps.map(function(x, n) {
                return `
                <button
                    data-go="${n}"
                    class="${n === i ? "on" : ""}"
                >
                    ${st.done.includes(n) ? "✓ " : ""}
                    ${String(n + 1).padStart(2, "0")}
                    / ${esc(x.t)}
                </button>`;
            }).join("")}
        </aside>

        <article class="tutorial-content">

            <p class="mute">
                SECTION ${String(i + 1).padStart(2, "0")}
            </p>

            <h2>${esc(s.t)}</h2>

            <p>${esc(s.x)}</p>

            ${visual(p, s)}

            ${s.code ? `
                <button id="copy">Copy code</button>
                <pre><code>${esc(s.code)}</code></pre>
            ` : ""}

            <div class="fix">
                <p>
                    <b>Common mistake:</b> ${esc(s.m)}
                    <br>
                    <b>Solution:</b> ${esc(s.f)}
                </p>
            </div>

            <div class="row">

                <button
                    data-go="${i - 1}"
                    ${i === 0 ? "disabled" : ""}
                >
                    Previous
                </button>

                <button class="primary" id="done">
                    ${done ? "Mark as not done" : "Mark as done"}
                </button>

                <button
                    data-go="${i + 1}"
                    ${i === p.steps.length - 1 ? "disabled" : ""}
                >
                    Next →
                </button>

                <button id="reset">
                    Reset progress
                </button>

            </div>

        </article>

    </div>
    `;

    function redraw() {
        save(id, st);
        project(id);
    }

    // Section navigation.
    app.querySelectorAll("[data-go]").forEach(function(b) {
        b.onclick = function() {
            var nextStep = Number(b.getAttribute("data-go"));

            if (
                Number.isInteger(nextStep) &&
                nextStep >= 0 &&
                nextStep < p.steps.length
            ) {
                st.step = nextStep;
                redraw();
                window.scrollTo(0, 0);
            }
        };
    });

    // Mark section completed or incomplete.
    document.getElementById("done").onclick = function() {
        st.done = done
            ? st.done.filter(function(n) {
                return n !== i;
            })
            : st.done.concat([i]);

        redraw();
    };

    // Reset progress.
    document.getElementById("reset").onclick = function() {
        if (confirm("Reset all progress for this project?")) {
            st.step = 0;
            st.done = [];
            redraw();
        }
    };

    // Copy code with a fallback for clipboard restrictions.
    var copy = document.getElementById("copy");

    if (copy) {
        copy.onclick = function() {
            var textArea = document.createElement("textarea");
            textArea.value = s.code;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";

            document.body.appendChild(textArea);
            textArea.select();

            try {
                var copied = document.execCommand("copy");
                copy.textContent = copied ? "Copied!" : "Copy unavailable";
            } catch (error) {
                copy.textContent = "Copy unavailable";
            }

            document.body.removeChild(textArea);
        };
    }

    // Highlight matching connection row.
    app.querySelectorAll("g[data-i]").forEach(function(g) {

        function highlight() {
            app.querySelectorAll("tr").forEach(function(t) {
                t.classList.toggle(
                    "on",
                    t.id === "w" + g.getAttribute("data-i")
                );
            });
        }

        g.onclick = highlight;

        g.onkeydown = function(e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                highlight();
            }
        };
    });
}


// ==========================================
// PAGE ROUTING
// ==========================================

function route() {
    var parts = location.hash.slice(1).split("/");
    var page = parts[0];
    var arg = parts[1];

    if (page === "explore") {
        explore();
    }

    else if (page === "project") {
        project(arg || "");
    }

    else if (page === "basics") {

        app.innerHTML = `
        <h1>Technical basics</h1>

        <p class="mute">
            Fundamentals behind the Smart Blind Stick.
        </p>

        <div class="grid">

            ${BASICS.map(function(b) {
                return `
                <details class="card">
                    <summary>${esc(b[0])}</summary>
                    <p>${esc(b[1])}</p>
                </details>`;
            }).join("")}

        </div>
        `;
    }

    else {
        home();
    }

    window.scrollTo(0, 0);
}


// ==========================================
// START WEBSITE
// ==========================================

window.addEventListener("hashchange", route);

route();