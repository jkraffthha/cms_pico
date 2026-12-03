(function ($) {
    'use strict';

    $.fn.octemplate = function (vars) {
        vars = vars || {};

        if (!this.length) {
            return $();
        }

        var template = this.first().html() || '';

        template = template.replace(/\{([A-Za-z0-9_.]+)\}/g, function (match, key) {
            var value = vars;
            var parts = key.split('.');

            for (var i = 0; i < parts.length; i++) {
                if (
                    value === null ||
                    value === undefined ||
                    typeof value !== 'object' ||
                    !(parts[i] in value)
                ) {
                    return '';
                }

                value = value[parts[i]];
            }

            if (value === null || value === undefined) {
                return '';
            }

            return String(value);
        });

        return $(template.trim());
    };

    $.ajaxSetup({
        beforeSend: function (xhr) {
            if (window.OC && OC.requestToken) {
                xhr.setRequestHeader('requesttoken', OC.requestToken);
            }
        }
    });
})(jQuery);
