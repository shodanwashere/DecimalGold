//--------------------------------------------------------------------------------------------
/*:
 * @plugindesc (v.0.1) Alters the way prices are drawn so prices are displayed in decimal format.
 *
 * @author - shodan
 *
 */

(function() {
  Window_Gold.prototype.refresh = function() {
    var x = this.textPadding();
    var width = this.contents.width - this.textPadding() * 2;
    this.contents.clear();
    this.drawCurrencyValue(this.currencyUnit(), parseFloat(this.value()/100).toFixed(2), x, 0, width);
  };

  Window_ShopBuy.prototype.drawItem = function(index) {
    var item = this._data[index];
    var rect = this.itemRect(index);
    var priceWidth = 96;
    rect.width -= this.textPadding();
    this.changePaintOpacity(this.isEnabled(item));
    this.drawItemName(item, rect.x, rect.y, rect.width - priceWidth);
    this.drawText(parseFloat(this.price(item) / 100).toFixed(2), rect.x + rect.width - priceWidth, rect.y, priceWidth, 'right');
    this.changePaintOpacity(true);
};

  Window_ShopNumber.prototype.drawTotalPrice = function() {
    var total = parseFloat((this._price / 100) * this._number).toFixed(2);
    var width = this.contentsWidth() - this.textPadding();
    this.drawCurrencyValue(this._currencyUnit, total, 0, this.priceY(), width);
  };
})();
