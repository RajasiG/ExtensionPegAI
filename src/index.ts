import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import { ICommandPalette } from '@jupyterlab/apputils';

//import { ISettingRegistry } from '@jupyterlab/settingregistry';
/**
 * Initialization data for the jupyterlab_apod extension.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: 'jupyterlab-apod',
  description: 'Show a random NASA Astronomy Picture of the Day in a JupyterLab panel.',
  autoStart: true,
  requires: [ICommandPalette],
  activate: (app: JupyterFrontEnd, palette: ICommandPalette) => {
    console.log('JupyterLab extension jupyterlab_apod is activated!');
    console.log('ICommandPalette:', palette);
  }
};
/**
 * Initialization data for the myextension extension.
 */
// const plugin: JupyterFrontEndPlugin<void> = {
//   id: 'myextension:plugin',
//   description: 'A JupyterLab extension. for aibot',
//   autoStart: true,
//   optional: [ISettingRegistry],
//   activate: (app: JupyterFrontEnd, settingRegistry: ISettingRegistry | null) => {
//     console.log('JupyterLab extension myextension is activated!');

//     if (settingRegistry) {
//       settingRegistry
//         .load(plugin.id)
//         .then(settings => {
//           console.log('myextension settings loaded:', settings.composite);
//         })
//         .catch(reason => {
//           console.error('Failed to load settings for myextension.', reason);
//        });
 //   }
 // }
//

export default plugin;
