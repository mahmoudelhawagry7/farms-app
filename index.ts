import './src/rtl'; // must be first: forces RTL before anything renders
import { registerRootComponent } from 'expo';

import App from './App';

registerRootComponent(App);
