(function (Drupal) {
  'use strict';

  Drupal.AjaxCommands.prototype.rerenderThumbnail = function (ajax, response, status) {
    document.querySelectorAll(response.selector).forEach(function (image) {
      image.setAttribute('src', image.getAttribute('src') + '1');
    });
  };

})(Drupal);
