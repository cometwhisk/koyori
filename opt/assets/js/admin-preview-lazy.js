( function () {
	'use strict';

	function loadPreviews( root ) {
		if ( ! root ) {
			return;
		}

		root.querySelectorAll( 'img[loading="lazy"]' ).forEach( function ( image ) {
			if ( image.complete ) {
				return;
			}

			image.loading = 'eager';

			var source = image.getAttribute( 'src' );
			if ( source && ! image.dataset.koyoriLazyForced ) {
				image.dataset.koyoriLazyForced = '1';
				image.src = source;
			}
		} );
	}

	function loadActiveSections() {
		document.querySelectorAll( '.csf-section' ).forEach( function ( section ) {
			if ( section.offsetParent !== null ) {
				loadPreviews( section );
			}
		} );
	}

	function init() {
		window.setTimeout( loadActiveSections, 50 );
		window.setTimeout( loadActiveSections, 400 );
		window.setTimeout( loadActiveSections, 1200 );

		document.addEventListener( 'click', function ( event ) {
			if ( event.target.closest( '.csf-nav a, .csf-accordion-title' ) ) {
				window.setTimeout( loadActiveSections, 50 );
				window.setTimeout( loadActiveSections, 400 );
			}
		} );

		window.addEventListener( 'hashchange', function () {
			window.setTimeout( loadActiveSections, 50 );
		} );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
} )();
