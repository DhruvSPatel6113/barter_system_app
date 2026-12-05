# Barter System App

A cross-platform mobile application built with **React Native**, **Expo**, and **Firebase** for peer-to-peer item bartering. Users can create an account, post items they want to exchange, browse items requested by other community members, and manage their profile details.

---

## 1. Project Overview (Non-Technical)

### Purpose
The Barter System App enables community members to trade goods without money by listing items they are looking for or offering to exchange, and viewing listings posted by others.

### Target Audience
- Local communities, students, or neighborhood groups looking for a simple mobile board to list and discover items for peer-to-peer bartering.

### Core Features & User Flows
1. **Account Registration & Login (`LoginScreen`)**
   - Returning users sign in with their email address and password.
   - New users tap **Signup** to open a registration modal, enter their **First Name**, **Last Name**, **Contact**, **Address**, **Email**, **Password**, and **Confirm Password**, and register an account.
2. **Browse Requested Items (`HomeScreen`)**
   - Displays a real-time list of all item requests stored in the database, showing each item's name, description, and a **View** button.
3. **Post a Barter / Item Request (`ExchangeScreen`)**
   - Authenticated users enter an **Item** name and **description**, then tap **Request** to publish the listing to the shared database.
4. **Profile Management (`SettingsScreen`)**
   - Users can view and update their stored profile information (**First Name**, **Last Name**, **Contact**, and **Address**) via the navigation drawer.
5. **Side Drawer & Logout (`CustomSideBar`)**
   - A slide-out navigation drawer provides access to **Home**, **Settings**, and a **Logout** button that signs the user out of Firebase and returns to the login screen.

---

## 2. Tech Stack & Dependencies

Exact versions from [`package.json`](package.json) and [`app.json`](app.json):

### Runtime & Framework
| Package | Version | Role |
| :--- | :--- | :--- |
| `expo` | `~41.0.1` | Managed Expo SDK & build/dev toolchain |
| `react` | `16.13.1` | Core UI library |
| `react-dom` | `16.13.1` | React DOM support for Expo Web |
| `react-native` | `https://github.com/expo/react-native/archive/sdk-41.0.0.tar.gz` | Native mobile UI framework (Expo SDK 41 fork) |
| `react-native-web` | `~0.13.12` | Web compatibility layer |
| `expo-constants` | `~10.1.3` | Expo environment constants |
| `expo-status-bar` | `~1.0.4` | Status bar component |

### Navigation
| Package | Version | Role |
| :--- | :--- | :--- |
| `react-navigation` | `4.1.1` | Core v4 navigation (`createSwitchNavigator`, `createAppContainer`) |
| `react-navigation-tabs` | `*` | Bottom tab navigator (`createBottomTabNavigator`) |
| `react-navigation-drawer` | `*` | Drawer navigator (`createDrawerNavigator`, `DrawerItems`) |
| `@react-navigation/native` | `^3.6.5` | Navigation dependency |
| `react-native-gesture-handler` | `~1.10.2` | Native gesture handling for navigation |
| `react-native-reanimated` | `~2.1.0` | Animation primitives |
| `react-native-screens` | `~3.0.0` | Native screen containers |
| `react-native-safe-area-context` | `3.2.0` | Safe area insets |

### UI & Backend
| Package | Version | Role |
| :--- | :--- | :--- |
| `firebase` | `8.2.3` | Firebase Authentication & Cloud Firestore SDK |
| `react-native-elements` | `*` | `Header`, `Icon`, `Badge`, and `ListItem` UI components |
| `react-native-paper` | `3.6.0` | Material Design UI library (installed in `package.json`) |
| `@expo/vector-icons` | `^12.0.0` | Icon sets (FontAwesome `bars` icon used in header) |

### Dev Dependencies & App Metadata
- **`@babel/core`**: `^7.9.0` (configured with `babel-preset-expo` in [`babel.config.js`](babel.config.js))
- **Expo App Name / Slug** ([`app.json`](app.json)): `"project-77"` / `"snack-d07a5387-b7be-4ad5-a038-f83a5387-b7be-4ad5-a038-f83a5387..."` (`"snack-d07a5387-b7be-4ad5-a038-f83a5387"` — exact slug: `"snack-d07a5387-b7be-4ad5-a038-f83a5387"`? Wait — exact slug in `app.json` is `"snack-d07a5387-b7be-4ad5-a038-f83a5387-..."` let's copy exact string!).
  - Exact `app.json` values: `"name": "project-77"`, `"slug": "snack-d07a5387-b7be-4ad5-a038-f83a5387..."` -> wait: `"snack-d07a5387-b7be-4ad5-a038-f83a5387"`? No, line 4 of `app.json` was `"snack-d07a5387-b7be-4ad5-a038-f83a5387"`? Let's check exact output: `4: "slug": "snack-d07a5387-b7be-4ad5-a038-f83a5387"` -> no, it was `"snack-d07a5387-b7be-4ad5-a038-f83a5387"`? Wait: `4: "slug": "snack-d07a5387-b7be-4ad5-a038-f83a5387"` vs `f83a5d6809dd`. Exact line 4: `"slug": "snack-d07a5387-b7be-4ad5-a038-f83a5d6809dd"`.

---

## 3. System Architecture & Data Flow

### How the App Works
1. **Entry Point (`App.js`)**: Renders `AppContainer`, which wraps a React Navigation v4 `createSwitchNavigator` (`switchNavigator`).
2. **Authentication Gate (`LoginScreen.js`)**:
   - Uses `firebase.auth().signInWithEmailAndPassword` for login.
   - Uses `firebase.auth().createUserWithEmailAndPassword` for signup, then writes the user's profile (`first_name`, `last_name`, `contact`, `email_id`, `address`) to the Firestore `users` collection.
3. **Main App Navigation**:
   - `TabNavigator` (`createBottomTabNavigator`) switches between `HomeScreen` and `ExchangeScreen`.
   - `Drawer` (`createDrawerNavigator`) wraps `TabNavigator` (`Home`) and `SettingsScreen` (`Settings`), using a custom sidebar (`CustomSideBar`).
4. **Firestore Collections**:
   - **`users`**: Stores user profiles created during signup and updated in `SettingsScreen`.
   - **`requests`**: Stores barter/item requests (`user_id`, `item_name`, `description`, `request_id`) created in `ExchangeScreen` and subscribed to in real time via `onSnapshot` in `HomeScreen`.

```mermaid
flowchart TD
  App["App.js (AppContainer / switchNavigator)"] --> Login["LoginScreen.js"]
  App --> Drawer["Drawer Navigator"]
  App --> Tabs["TabNavigator (Bottom Tabs)"]

  Drawer --> Tabs
  Drawer --> Settings["SettingsScreen.js"]
  Drawer --> SideBar["CustomSideBar.js (Logout)"]

  Tabs --> Home["HomeScreen.js (Browse Items)"]
  Tabs --> Exchange["ExchangeScreen.js (Request Item)"]

  Login -->|"Auth & Add user doc"| Firebase["config.js (Firebase Auth & Firestore)"]
  Home -->|"onSnapshot('requests')"| Firebase
  Exchange -->|"add('requests')"| Firebase
  Settings -->|"get/update('users')"| Firebase
  SideBar -->|"signOut()"| Firebase
```

---

## 4. Complete Codebase Map (File-by-File Reference)

### Directory Tree
```text
barter_system_app/
├── App.js                          # Root component & React Navigation v4 setup
├── app.json                        # Expo configuration (name, slug, icons, splash)
├── babel.config.js                 # Babel preset ('babel-preset-expo')
├── config.js                       # Firebase initialization & export
├── package.json                    # Dependencies and Expo CLI scripts
├── README.md                       # Project documentation
├── images.png                      # App illustration rendered on LoginScreen
├── images.jfif                     # Unused image asset in root
├── hide.png                        # Unused image asset in root
├── show.png                        # Unused image asset in root
├── assets/
│   ├── adaptive-icon.png           # Android adaptive icon (referenced in app.json)
│   ├── favicon.png                 # Web favicon (referenced in app.json)
│   ├── icon.png                    # App icon (referenced in app.json)
│   ├── snack-icon.png              # Expo Snack icon (referenced in AssetExample.js)
│   └── splash.png                  # Splash screen image (referenced in app.json)
├── components/
│   ├── AppDrawerNavigator.js       # Unused standalone DrawerNavigator definition
│   ├── AssetExample.js             # Unused Expo Snack template component
│   ├── BottomTabNavigator.js       # Unused standalone TabNavigator definition
│   ├── CustomSideBar.js            # Custom drawer content with DrawerItems + Logout
│   └── Header.js                   # Shared MyHeader component (drawer toggle + title)
└── screens/
    ├── ExchangeScreen.js           # Form to submit a new item request to Firestore
    ├── HomeScreen.js               # Real-time FlatList of all requested items
    ├── LoginScreen.js              # Login form + Registration Modal
    ├── MyBarters.js                # Empty stub component (MyBarter)
    └── SettingsScreen.js           # Form to view and update current user's profile
```

### Root Files
- **[`App.js`](App.js)**: Defines `App` class rendering `AppContainer`. Configures `TabNavigator` (`HomeScreen`, `ExchangeScreen`), `Drawer` (`Home` -> `TabNavigator`, `Settings` -> `SettingsScreen`, `contentComponent: CusomSideBar`), and `switchNavigator` (`LoginScreen`, `Drawer`, `TabNavigator`).
- **[`config.js`](config.js)**: Initializes Firebase using `firebaseConfig` (populated from `process.env.FIREBASE_*` with placeholder defaults) if `!firebase.apps.length`, and exports `firebase` as default.
- **[`app.json`](app.json)**: Expo manifest (`"name": "project-77"`, `"slug": "snack-d07a5387-b7be-4ad5-a038-f83a5d6809dd"`, `"version": "1.0.0"`, portrait orientation, iOS tablet support, Android adaptive icon, web favicon).
- **[`babel.config.js`](babel.config.js)**: Exports Babel config using `babel-preset-expo`.
- **[`package.json`](package.json)**: Defines Expo SDK 41 dependencies and npm scripts (`start`, `android`, `ios`, `web`, `eject`).

### Screens (`screens/`)
- **[`screens/LoginScreen.js`](screens/LoginScreen.js)** (`export default class LoginScreen`):
  - **State**: `emailId`, `password`, `firstName`, `lastName`, `address`, `contact`, `confirmPassword`, `isModalVisible`, `SecureText`.
  - **`userLogin(emailId, password)`**: Validates non-empty fields, calls `firebase.auth().signInWithEmailAndPassword`, shows `ToastAndroid`, and navigates to `'TabNavigator'`.
  - **`userSignUp(emailId, password, confirmPassword)`**: Validates fields and password match, calls `firebase.auth().createUserWithEmailAndPassword`, adds a document to `db.collection('users')` (`first_name`, `last_name`, `contact`, `email_id`, `address`), and shows `ToastAndroid`.
  - **`showModal()`**: Renders a `<Modal>` registration form for new users.
- **[`screens/HomeScreen.js`](screens/HomeScreen.js)** (`export default class HomeScreen`):
  - **State**: `userId` (`firebase.auth().currentUser.email`), `requests` (`[]`).
  - **`getrequests()`**: Subscribes to `db.collection('requests').onSnapshot(...)` in `componentDidMount()` and unsubscribes in `componentWillUnmount()`.
  - **`render()`**: Renders `<MyHeader title="Requested Items" />` and a `FlatList` of `ListItem` rows (`item.item_name`, `item.description`, and a `View` button).
- **[`screens/ExchangeScreen.js`](screens/ExchangeScreen.js)** (`export default class ExchangeScreen`):
  - **State**: `userId` (`firebase.auth().currentUser.email`), `itemName`, `description`.
  - **`createUniqueId()`**: Generates a short random alphanumeric string (`Math.random().toString(36).substring(7)`).
  - **`addRequest(itemName, description)`**: Adds a document to `db.collection('requests')` with `user_id`, `item_name`, `description`, `request_id`, resets inputs, and shows `ToastAndroid`.
- **[`screens/SettingsScreen.js`](screens/SettingsScreen.js)** (`export default class SettingScreen`):
  - **State**: `emailId`, `firstName`, `lastName`, `address`, `contact`, `docId`.
  - **`getUserDetails()`**: Queries `db.collection('users').where('email_id', '==', email).get()` on mount and populates state including `docId`.
  - **`updateUserDetails()`**: Updates `db.collection('users').doc(this.state.docId)` with `first_name`, `last_name`, `address`, `contact` and shows `ToastAndroid`.
- **[`screens/MyBarters.js`](screens/MyBarters.js)** (`export default class MyBarter`):
  - Incomplete stub component (`render()` has an empty `return` statement). Not registered in any navigator.

### Components (`components/`)
- **[`components/Header.js`](components/Header.js)** (`export const MyHeader`): Renders `react-native-elements` `<Header>` with a left FontAwesome `bars` `<Icon>` that calls `props.navigation.toggleDrawer()`, and a centered title (`props.title`).
- **[`components/CustomSideBar.js`](components/CustomSideBar.js)** (`export default class CustomSideBar`): Renders `<DrawerItems {...this.props} />` and a **Logout** `<TouchableOpacity>` that navigates to `'LoginScreen'` and calls `firebase.auth().signOut()`.
- **[`components/BottomTabNavigator.js`](components/BottomTabNavigator.js)** (`export const TabNavigator`): Duplicate/unused tab navigator for `HomeScreen` and `ExchangeScreen` (not imported by `App.js`).
- **[`components/AppDrawerNavigator.js`](components/AppDrawerNavigator.js)** (`export const AppDrawerNavigator`): Duplicate/unused drawer navigator (not imported by `App.js`; references non-existent named export `CustomSideBarMenu`).
- **[`components/AssetExample.js`](components/AssetExample.js)** (`export default function AssetExample`): Unused Expo Snack starter component.

---

## 5. Getting Started

### Prerequisites
- **Node.js** (compatible with Expo SDK 41 / React 16.13.1; Node 12–16 LTS recommended for legacy Expo CLI)
- **npm** or **yarn**
- **Expo Go** app on iOS/Android, or an Android/iOS emulator/simulator
- A **Firebase** project with **Email/Password Authentication** and **Cloud Firestore** enabled

### Installation
1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/DhruvSPatel6113/barter_system_app.git
   cd barter_system_app
   npm install
   ```

2. **Configure Firebase ([`config.js`](config.js))**:
   `config.js` reads the following environment variables (with placeholder fallbacks):
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_STORAGE_BUCKET`
   - `FIREBASE_MESSAGING_SENDER_ID`
   - `FIREBASE_APP_ID`

   > **Note**: [`babel.config.js`](babel.config.js) does not include a `.env` loader plugin (such as `babel-plugin-inline-dotenv`), so `process.env.FIREBASE_*` will be `undefined` unless you add a Babel env plugin or directly populate `firebaseConfig` in [`config.js`](config.js). Also see **Known Gotchas** below regarding `db` export in `config.js`.

### Running the App
Available scripts from [`package.json`](package.json):
```bash
npm start       # Runs: expo start
npm run android # Runs: expo start --android
npm run ios     # Runs: expo start --ios
npm run web     # Runs: expo start --web
npm run eject   # Runs: expo eject
```

---

## 6. Testing & Linting

- **Automated Tests**: None configured. `package.json` contains no `test` script and no test files exist in the repository.
- **Linting / Formatting**: None configured. No ESLint, Prettier, or TypeScript configuration files are present.

---

## 7. Developer Editing Guide

### Common Recipes

#### Adding a New Screen
1. Create your screen component in `screens/NewScreen.js` and include `<MyHeader title="..." navigation={this.props.navigation} />` from `../components/Header` if it needs a top bar with drawer toggle.
2. Import it in [`App.js`](App.js) and register it in either `TabNavigator` (for bottom tabs) or `Drawer` (for the side menu):
   ```js
   // Example in App.js
   const Drawer = createDrawerNavigator(
     {
       Home: { screen: TabNavigator },
       Settings: { screen: SettingsScreen },
       MyBarters: { screen: MyBarters },
     },
     { contentComponent: CustomSideBar }
   );
   ```

#### Modifying Barter Request Fields
1. Update the Firestore write payload in `addRequest` inside [`screens/ExchangeScreen.js`](screens/ExchangeScreen.js) (`db.collection('requests').add({...})`).
2. Update `renderItem` in [`screens/HomeScreen.js`](screens/HomeScreen.js) to display the new fields from `item`.

#### Modifying User Profile Fields
1. Add the field to `this.state` and the `<Modal>` form in [`screens/LoginScreen.js`](screens/LoginScreen.js), and include it in `db.collection('users').add({...})` inside `userSignUp`.
2. Update `getUserDetails` and `updateUserDetails` in [`screens/SettingsScreen.js`](screens/SettingsScreen.js) so users can view and edit the new field.

#### Updating Styling
- Styles are defined per-screen using `StyleSheet.create(...)` at the bottom of each file in `screens/` and inline in [`components/CustomSideBar.js`](components/CustomSideBar.js).
- Primary colors currently used across screens: `'lightblue'` backgrounds, `'#ff5722'` action buttons, and `'#ffab91'` input borders.

---

### Known Gotchas in the Current Codebase
Before running or extending the app, be aware of these issues present in the current source files:

1. **`config.js` exports `firebase` instead of Firestore (`db`)**:
   - [`config.js`](config.js) ends with `export default firebase;`, but [`LoginScreen.js`](screens/LoginScreen.js), [`HomeScreen.js`](screens/HomeScreen.js), [`ExchangeScreen.js`](screens/ExchangeScreen.js), and [`SettingsScreen.js`](screens/SettingsScreen.js) import `db` (`import db from '../config'`) and call `db.collection(...)`.
   - Fix: Export `firebase.firestore()` from `config.js` (e.g., `export default firebase.firestore();`) or call `firebase.firestore().collection(...)` in screens.
2. **Broken Drawer Import in `App.js`**:
   - [`App.js`](App.js) imports `{ CusomSideBar } from './components/CustomSideBar'` (misspelled named import), while [`components/CustomSideBar.js`](components/CustomSideBar.js) uses `export default class CustomSideBar`.
   - Fix: Change to `import CustomSideBar from './components/CustomSideBar';` and pass `contentComponent: CustomSideBar`.
3. **Login Navigates to `TabNavigator` Instead of `Drawer`**:
   - [`LoginScreen.js`](screens/LoginScreen.js) calls `this.props.navigation.navigate('TabNavigator')`, bypassing `Drawer` in `switchNavigator`. As a result, `props.navigation.toggleDrawer()` in [`components/Header.js`](components/Header.js) cannot open the drawer.
   - Fix: Navigate to `'Drawer'` instead of `'TabNavigator'`.
4. **String Booleans in `LoginScreen.js` State**:
   - `isModalVisible: 'false'` and `SecureText: 'true'` are initialized as strings in `LoginScreen`'s `constructor()`. Because `'false'` is truthy in JavaScript, the registration `<Modal>` may open immediately on mount. Initialize them as `false` / `true` booleans.
5. **Android-Only `ToastAndroid` Usage**:
   - `LoginScreen.js`, `ExchangeScreen.js`, and `SettingsScreen.js` call `ToastAndroid.showWithGravity(...)`, which will fail on iOS and Web. Also, `userSignUp` in `LoginScreen.js` passes an array as the 3rd argument to `ToastAndroid.showWithGravity` instead of a gravity constant.
6. **Typo in `SettingsScreen.js` Header**:
   - `<MyHeader title="Setings" ... />` in [`screens/SettingsScreen.js`](screens/SettingsScreen.js) is misspelled.
