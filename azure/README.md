# Smart Weather on Azure

This repository contains the Smart Weather System application source. The live Azure app is [Weather Search - Smart Weather System](https://nasa-smartweather-h4fsb4gfd6csh5at.uaenorth-01.azurewebsites.net).

`nasa-smartweather.template.json` is a filtered, secret-free ARM reference export for the app’s App Service and its existing App Service plan. It does not contain runtime app settings, credentials, or the app database. Azure reported unsupported child resource types in the source group export, so review the template before any deployment.

The template is inert in GitHub. This repository has no deployment workflow, and adding or storing it does not create Azure resources. Do not deploy it unless you intend to create or change Azure resources; some resources may incur charges.

Azure’s deployment metadata has no Git source connected. The existing app source is in this repository. Azure has disabled SCM Basic Publishing access, so this update does not enable Kudu or change the running app.
