# DecimalGold
An RPG Maker MV plugin that alters the way prices are drawn so prices are displayed in decimal format. This works well for games that require a "dollars and cents" type of currency.

## Usage
To use this plugin, simply drop it in your project's `js/plugins` directory, then activate it in your plugin list.
**Warning**: If you use `YEP_CoreEngine.js` (and optionally `YEP_ShopMenuCore.js`), please make sure this plugin loads after those. Currently doing this disables the display of an icon for the currency instead of the defined term in Database > System.

With the plugin loaded, the party's currency and all item prices are equivalent to the set values in the database divided by 100. Thus, if you have a potion worth 50 Gold...

<img width="661" height="277" alt="image" src="https://github.com/user-attachments/assets/d92c8a36-9623-466c-ac09-9decfccd762d" />

...then, in-game, the price for it will be $0.50 (50 cents).

<img width="812" height="519" alt="image" src="https://github.com/user-attachments/assets/2eb32ee3-4783-4647-86d5-ae760ec0d1be" />

## Compatibility
This plugin currently works on **RPG Maker MV 1.6.3**. It may technically be compatible with **RPG Maker MZ**, but I can't say for sure since I can't test it at the moment.

## Credits
- [Decimal Currency - forums.rpgmakerweb.com](https://forums.rpgmakerweb.com/threads/decimal-currency.98209/)
- [KinoAR's RPG Maker MV JavaScript API Documentation](https://kinoar.github.io/rmmv-doc-web/)
