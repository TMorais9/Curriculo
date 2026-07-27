"use strict";

const API_URL = "http://localhost:3000/api/portfolio";

async function loadPortfolio() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(
                `Erro no pedido: ${response.status}`
            );
        }

        const portfolio = await response.json();

        displayPersonalInformation(
            portfolio.personalInformation
        );

        displaySkills(portfolio.skills);
        displayExperience(portfolio.experience);
        displayMaterials(portfolio.materials);
    } catch (error) {
        console.error("Erro ao carregar portefólio:", error);

        document.querySelector("#name").textContent =
            "Não foi possível carregar os dados.";

        document.querySelector("#introduction").textContent =
            "Confirma se o backend está ligado.";
    }
}

function displayPersonalInformation(information) {
    document.querySelector("#name").textContent =
        information.name;

    document.querySelector("#profession").textContent =
        information.profession;

    document.querySelector("#introduction").textContent =
        information.introduction;

    document.querySelector("#about-text").textContent =
        information.introduction;

    document.querySelector("#contact-information").innerHTML = `
        <a href="mailto:${information.email}">
            ${information.email}
        </a>

        |

        <a
            href="${information.linkedin}"
            target="_blank"
            rel="noopener noreferrer"
        >
            LinkedIn
        </a>
    `;
}

function displaySkills(skills) {
    const container = document.querySelector(
        "#skills-container"
    );

    container.innerHTML = skills
        .map((skill) => {
            return `
                <article class="card">
                    <h3>${skill.title}</h3>
                    <p>${skill.description}</p>
                </article>
            `;
        })
        .join("");
}

function displayExperience(experience) {
    const container = document.querySelector(
        "#experience-container"
    );

    container.innerHTML = experience
        .map((job) => {
            return `
                <article class="card">
                    <h3>${job.position}</h3>
                    <h4>${job.company}</h4>
                    <span>${job.period}</span>
                    <p>${job.description}</p>
                </article>
            `;
        })
        .join("");
}

function displayMaterials(materials) {
    const container = document.querySelector(
        "#materials-container"
    );

    container.innerHTML = materials
        .map((material) => {
            const fileURL = material.file.startsWith("/")
                ? `http://localhost:3000${material.file}`
                : material.file;

            return `
                <article class="card">
                    <h3>${material.title}</h3>
                    <p>${material.description}</p>

                    <a
                        href="${fileURL}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Abrir material
                    </a>
                </article>
            `;
        })
        .join("");
}

document.addEventListener(
    "DOMContentLoaded",
    loadPortfolio
);