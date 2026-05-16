# My BAS App

This is a sample SAP Business Application Studio project configured for deployment into Cloud Foundry using SAP BTP CI/CD.

## Features
- Node.js backend with Express
- Static frontend served from `/src`
- CI/CD pipeline defined in `pipeline/config.yml`

## Deployment
1. Push to GitHub/GitLab/Bitbucket/Azure Repos.
2. Register repository in SAP BTP CI/CD service.
3. Pipeline runs build, acceptance, deploy, finalize stages.
