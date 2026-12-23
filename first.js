
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const aboutInput = document.getElementById("about");

const educationFields = document.getElementById("education-fields");
const skillsFields = document.getElementById("skills-fields");
const projectsFields = document.getElementById("projects-fields");
const experienceFields = document.getElementById("experience-fields");

const resumePreview = document.getElementById("resume-preview");
const templateSelect = document.getElementById("template");
const themeMiniPreview = document.getElementById("theme-mini-preview");

let resumeData = {
    name: "",
    email: "",
    phone: "",
    address: "",
    about: "",
    education: [],
    skills: [],
    projects: [],
    experience: []
};

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

function updateThemePreview() {
    const selectedTemplate = templateSelect.value;

    resumePreview.classList.remove("template-one", "template-two");
    resumePreview.classList.add(selectedTemplate);

    themeMiniPreview.classList.remove("template-one", "template-two");
    themeMiniPreview.classList.add(selectedTemplate);
}

function addEducationData(data = {}) {
    const card = document.createElement("div");

    card.classList.add("entry-card");

    card.innerHTML = `
        <h4>Education Details</h4>

        <label>Degree / Qualification</label>
        <input type="text" data-field="degree"
            placeholder="e.g. B.Tech Information Technology"
            value="${escapeHTML(data.degree || "")}">

        <label>School / College</label>
        <input type="text" data-field="college"
            placeholder="Enter institution name"
            value="${escapeHTML(data.college || "")}">

        <label>Year</label>
        <input type="text" data-field="year"
            placeholder="e.g. 2025 - 2029"
            value="${escapeHTML(data.year || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    educationFields.appendChild(card);
    updatePreview();
}

function addSkill(data = {}) {
    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <label>Skill</label>

        <input type="text" data-field="skill"
            placeholder="e.g. HTML, CSS, Python"
            value="${escapeHTML(data.skill || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    skillsFields.appendChild(card);
    updatePreview();
}

function addProject(data = {}) {
    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Project Details</h4>

        <label>Project Name</label>
        <input type="text" data-field="projectName"
            placeholder="Enter project name"
            value="${escapeHTML(data.projectName || "")}">

        <label>Description</label>
        <textarea data-field="description"
            placeholder="Describe your project">${escapeHTML(data.description || "")}</textarea>

        <label>Technologies Used</label>
        <input type="text" data-field="technologies"
            placeholder="HTML, CSS, JavaScript"
            value="${escapeHTML(data.technologies || "")}">

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    projectsFields.appendChild(card);
    updatePreview();
}

function addExperience(data = {}) {
    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Experience Details</h4>

        <label>Job Title / Position</label>
        <input type="text" data-field="position"
            placeholder="Enter your position"
            value="${escapeHTML(data.position || "")}">

        <label>Company</label>
        <input type="text" data-field="company"
            placeholder="Enter company name"
            value="${escapeHTML(data.company || "")}">

        <label>Duration</label>
        <input type="text" data-field="duration"
            placeholder="e.g. June 2025 - August 2025"
            value="${escapeHTML(data.duration || "")}">

        <label>Description</label>
        <textarea data-field="description"
            placeholder="Describe your responsibilities">${escapeHTML(data.description || "")}</textarea>

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    experienceFields.appendChild(card);
    updatePreview();
}

function get_entries_from_user(container, fields) {
    const cards = container.querySelectorAll(".entry-card");

    return Array.from(cards).map(function(card) {
        const entry = {};

        fields.forEach(function(field) {
            const input = card.querySelector(`[data-field="${field}"]`);
            entry[field] = input ? input.value.trim() : "";
        });

        return entry;
    });
}

function collectData() {
    resumeData.name = nameInput.value.trim();
    resumeData.email = emailInput.value.trim();
    resumeData.phone = phoneInput.value.trim();
    resumeData.address = addressInput.value.trim();
    resumeData.about = aboutInput.value.trim();

    resumeData.education = get_entries_from_user(
        educationFields,
        ["degree", "college", "year"]
    );

    resumeData.skills = get_entries_from_user(
        skillsFields,
        ["skill"]
    );

    resumeData.projects = get_entries_from_user(
        projectsFields,
        ["projectName", "description", "technologies"]
    );

    resumeData.experience = get_entries_from_user(
        experienceFields,
        ["position", "company", "duration", "description"]
    );
}

function updatePersonalDetails() {
    document.getElementById("preview-name").textContent =
        resumeData.name || "Your Name";

    document.getElementById("preview-email").textContent =
        resumeData.email || "Email Address";

    document.getElementById("preview-phone").textContent =
        resumeData.phone || "Phone Number";

    document.getElementById("preview-address").textContent =
        resumeData.address || "Address";

    document.getElementById("preview-about").textContent =
        resumeData.about || "Your professional summary will appear here.";
}

function updateEducation() {
    const preview = document.getElementById("preview-education");

    const entries = resumeData.education.filter(function(item) {
        return item.degree || item.college || item.year;
    });

    if (entries.length === 0) {
        preview.innerHTML =
            '<p class="empty-message">Your education will appear here.</p>';
        return;
    }

    preview.innerHTML = entries.map(function(item) {
        return `
            <div class="resume-entry">
                <h3>${escapeHTML(item.degree)}</h3>
                <p>${escapeHTML(item.college)}</p>
                <p class="entry-date">${escapeHTML(item.year)}</p>
            </div>
        `;
    }).join("");
}

function updateSkills() {
    const preview = document.getElementById("preview-skills");

    const skills = resumeData.skills.filter(function(item) {
        return item.skill.trim() !== "";
    });

    if (skills.length === 0) {
        preview.innerHTML =
            '<li class="empty-message">Your skills will appear here.</li>';
        return;
    }

    preview.innerHTML = skills.map(function(item) {
        return `<li>${escapeHTML(item.skill)}</li>`;
    }).join("");
}

function updateProjects() {
    const preview = document.getElementById("preview-projects");

    const projects = resumeData.projects.filter(function(item) {
        return item.projectName || item.description || item.technologies;
    });

    if (projects.length === 0) {
        preview.innerHTML =
            '<p class="empty-message">Your projects will appear here.</p>';
        return;
    }

    preview.innerHTML = projects.map(function(item) {
        return `
            <div class="resume-entry">
                <h3>${escapeHTML(item.projectName)}</h3>
                <p>${escapeHTML(item.description)}</p>
                <p><strong>Technologies:</strong>
                ${escapeHTML(item.technologies)}</p>
            </div>
        `;
    }).join("");
}

function updateExperience() {
    const preview = document.getElementById("preview-experience");

    const experiences = resumeData.experience.filter(function(item) {
        return item.position || item.company || item.duration || item.description;
    });

    if (experiences.length === 0) {
        preview.innerHTML =
            '<p class="empty-message">Your experience will appear here.</p>';
        return;
    }

    preview.innerHTML = experiences.map(function(item) {
        return `
            <div class="resume-entry">
                <h3>${escapeHTML(item.position)}</h3>
                <p>${escapeHTML(item.company)}</p>
                <p class="entry-date">${escapeHTML(item.duration)}</p>
                <p>${escapeHTML(item.description)}</p>
            </div>
        `;
    }).join("");
}

function updatePreview() {
    collectData();
    updatePersonalDetails();
    updateEducation();
    updateSkills();
    updateProjects();
    updateExperience();
    saveData();
}

function saveData() {
    localStorage.setItem(
        "resumeData",
        JSON.stringify(resumeData)
    );

    localStorage.setItem(
        "resumeSettings",
        JSON.stringify({
            template: templateSelect.value
        })
    );
}

function loadData() {
    const savedData = localStorage.getItem("resumeData");
    const savedSettings = localStorage.getItem("resumeSettings");

    if (savedData) {
        try {
            const data = JSON.parse(savedData);

            if (data && typeof data === "object" && !Array.isArray(data)) {
                nameInput.value = data.name || "";
                emailInput.value = data.email || "";
                phoneInput.value = data.phone || "";
                addressInput.value = data.address || "";
                aboutInput.value = data.about || "";

                if (Array.isArray(data.education)) {
                    data.education.forEach(function(item) {
                        addEducationData(item);
                    });
                }

                if (Array.isArray(data.skills)) {
                    data.skills.forEach(function(item) {
                        addSkill(item);
                    });
                }

                if (Array.isArray(data.projects)) {
                    data.projects.forEach(function(item) {
                        addProject(item);
                    });
                }

                if (Array.isArray(data.experience)) {
                    data.experience.forEach(function(item) {
                        addExperience(item);
                    });
                }
            }
        } catch (error) {
            console.error("Could not load saved resume data:", error);
        }
    }

    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);

            if (
                settings &&
                (settings.template === "template-one" ||
                 settings.template === "template-two")
            ) {
                templateSelect.value = settings.template;
            }
        } catch (error) {
            console.error("Could not load resume settings:", error);
        }
    }

    updateThemePreview();
    updatePreview();
}

templateSelect.addEventListener("change", function() {
    updateThemePreview();
    saveData();
});

document.getElementById("add-education").addEventListener("click", function() {
    addEducationData();
});

document.getElementById("add-skill").addEventListener("click", function() {
    addSkill();
});

document.getElementById("add-project").addEventListener("click", function() {
    addProject();
});

document.getElementById("add-experience").addEventListener("click", function() {
    addExperience();
});

document.querySelector(".form").addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-btn")) {
        const card = event.target.closest(".entry-card");

        if (card) {
            card.remove();
            updatePreview();
        }
    }
});

document.querySelectorAll(
    "#name, #email, #phone, #address, #about, " +
    "#education-fields, #skills-fields, " +
    "#projects-fields, #experience-fields"
).forEach(function(element) {
    element.addEventListener("input", function() {
        updatePreview();
    });
});

document.getElementById("download").addEventListener("click", function() {
    window.print();
});

loadData();
