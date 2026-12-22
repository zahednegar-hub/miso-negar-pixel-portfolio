<?php
/**
 * Miso data helpers: defaults, option merge, custom post type data, sanitizers.
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Read the theme JSON files. These are the shipped defaults for the preview and WordPress.
 *
 * @return array
 */
function miso_defaults() {
	static $defaults = null;
	if ( null !== $defaults ) {
		return $defaults;
	}
	$dir  = get_template_directory() . '/data/';
	$read = static function ( $file ) use ( $dir ) {
		$path = $dir . $file;
		if ( ! is_readable( $path ) ) {
			return array();
		}
		$raw  = file_get_contents( $path ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
		$data = json_decode( (string) $raw, true );
		return is_array( $data ) ? $data : array();
	};
	$base     = $read( 'base.json' );
	$projects = $read( 'projects.json' );
	$photos   = $read( 'photos.json' );

	$defaults = array_replace_recursive( $base, $projects, $photos );
	return $defaults;
}

/**
 * Resolve a theme-relative asset path to a full URL.
 *
 * @param string $path Path or absolute URL.
 * @return string
 */
function miso_url( $path ) {
	if ( ! $path ) {
		return '';
	}
	if ( preg_match( '#^(https?:)?//#', $path ) ) {
		return $path;
	}
	return trailingslashit( get_template_directory_uri() ) . ltrim( $path, '/' );
}

/**
 * Stored MISO STUDIO option (theme independent, stored in wp_options).
 *
 * @return array
 */
function miso_opt() {
	$opt = get_option( 'miso_studio', array() );
	return is_array( $opt ) ? $opt : array();
}

/**
 * Set a nested value by dot path.
 *
 * @param array  $arr   Target array (by reference).
 * @param string $path  Dot path, for example "settings.owner.en".
 * @param mixed  $value Value.
 */
function miso_set_path( array &$arr, $path, $value ) {
	$parts = explode( '.', $path );
	$ref   = &$arr;
	foreach ( $parts as $part ) {
		if ( ! isset( $ref[ $part ] ) || ! is_array( $ref[ $part ] ) ) {
			$ref[ $part ] = array();
		}
		$ref = &$ref[ $part ];
	}
	$ref = $value;
}

/**
 * Get the complete front-end data for the Miso app.
 *
 * @return array
 */
function miso_get_data() {
	static $data = null;
	if ( null !== $data ) {
		return $data;
	}
	$defaults = miso_defaults();
	$opt      = miso_opt();
	$data     = $defaults;
	$data['base'] = trailingslashit( get_template_directory_uri() );

	// Language.
	if ( ! empty( $opt['general']['defaultLang'] ) ) {
		$data['defaultLang'] = ( 'fa' === $opt['general']['defaultLang'] ) ? 'fa' : 'en';
	}

	// General settings.
	$g   = isset( $opt['general'] ) && is_array( $opt['general'] ) ? $opt['general'] : array();
	$map = array(
		'siteName_en' => 'settings.siteName.en', 'siteName_fa' => 'settings.siteName.fa',
		'brandName' => 'settings.brandName', 'owner_en' => 'settings.owner.en', 'owner_fa' => 'settings.owner.fa',
		'title_en' => 'settings.title.en', 'title_fa' => 'settings.title.fa',
		'intro_en' => 'settings.intro.en', 'intro_fa' => 'settings.intro.fa',
		'bio_en' => 'settings.bio.en', 'bio_fa' => 'settings.bio.fa',
		'location_en' => 'settings.location.en', 'location_fa' => 'settings.location.fa',
		'availability_en' => 'settings.availability.en', 'availability_fa' => 'settings.availability.fa',
		'email' => 'settings.email', 'phone' => 'settings.phone', 'website' => 'settings.website',
		'galleryUrl' => 'settings.galleryUrl', 'github' => 'settings.github', 'linkedin' => 'settings.linkedin',
	);
	foreach ( $map as $key => $path ) {
		if ( isset( $g[ $key ] ) && '' !== $g[ $key ] ) {
			miso_set_path( $data, $path, $g[ $key ] );
		}
	}

	// Palette.
	if ( ! empty( $opt['palette'] ) && is_array( $opt['palette'] ) ) {
		foreach ( $defaults['palette'] as $key => $unused ) {
			if ( ! empty( $opt['palette'][ $key ] ) && sanitize_hex_color( $opt['palette'][ $key ] ) ) {
				$data['palette'][ $key ] = sanitize_hex_color( $opt['palette'][ $key ] );
			}
		}
	}

	// Sound, typography, SEO.
	if ( ! empty( $opt['sound'] ) && is_array( $opt['sound'] ) ) {
		$data['sound'] = array_replace_recursive( $data['sound'], $opt['sound'] );
	}
	if ( ! empty( $opt['typography'] ) && is_array( $opt['typography'] ) ) {
		$data['typography'] = array_replace( $data['typography'], $opt['typography'] );
	}
	if ( ! empty( $opt['seo'] ) && is_array( $opt['seo'] ) ) {
		$data['seo'] = array_replace( $data['seo'], $opt['seo'] );
	}

	// Room state.
	if ( ! empty( $opt['roomstate'] ) && is_array( $opt['roomstate'] ) ) {
		foreach ( array( 'phase', 'weather' ) as $key ) {
			if ( ! empty( $opt['roomstate'][ $key ] ) ) {
				$data[ $key ] = $opt['roomstate'][ $key ];
			}
		}
		if ( isset( $opt['roomstate']['lampOn'] ) ) {
			$data['lampOn'] = (bool) $opt['roomstate']['lampOn'];
		}
	}

	// Room editor.
	if ( ! empty( $opt['room'] ) && is_array( $opt['room'] ) ) {
		$r = $opt['room'];
		if ( ! empty( $r['background'] ) ) {
			$data['room']['background'] = $r['background'];
		}
		if ( ! empty( $r['backgroundNight'] ) ) {
			$data['room']['backgroundNight'] = $r['backgroundNight'];
		}
		if ( ! empty( $r['objects'] ) && is_array( $r['objects'] ) ) {
			$objs = array();
			foreach ( $r['objects'] as $o ) {
				if ( ! is_array( $o ) || empty( $o['id'] ) ) {
					continue;
				}
				$objs[] = array(
					'id'      => sanitize_key( $o['id'] ),
					'label'   => array( 'en' => isset( $o['label_en'] ) ? $o['label_en'] : '', 'fa' => isset( $o['label_fa'] ) ? $o['label_fa'] : '' ),
					'hint'    => array( 'en' => isset( $o['hint_en'] ) ? $o['hint_en'] : '', 'fa' => isset( $o['hint_fa'] ) ? $o['hint_fa'] : '' ),
					'action'  => isset( $o['action'] ) ? sanitize_key( $o['action'] ) : '',
					'x'       => isset( $o['x'] ) ? (float) $o['x'] : 0,
					'y'       => isset( $o['y'] ) ? (float) $o['y'] : 0,
					'w'       => isset( $o['w'] ) && (float) $o['w'] > 0 ? (float) $o['w'] : 8,
					'h'       => isset( $o['h'] ) && (float) $o['h'] > 0 ? (float) $o['h'] : 8,
					'enabled' => ! empty( $o['enabled'] ),
					'sprite'  => ! empty( $o['sprite'] ) ? esc_url_raw( $o['sprite'] ) : '',
					'link'    => ! empty( $o['link'] ) ? esc_url_raw( $o['link'] ) : '',
				);
			}
			if ( $objs ) {
				$data['room']['objects'] = $objs;
			}
		}
	}

	// About & resume overrides.
	$about = isset( $opt['about'] ) && is_array( $opt['about'] ) ? $opt['about'] : array();
	foreach ( array( 'education', 'experience', 'certificates', 'services', 'values' ) as $key ) {
		if ( ! empty( $about[ $key ] ) && is_array( $about[ $key ] ) ) {
			if ( 'services' === $key ) {
				$data['services'] = $about[ $key ];
			} elseif ( 'values' === $key ) {
				$data['settings']['values'] = $about[ $key ];
			} else {
				$data['library'][ $key ] = $about[ $key ];
			}
		}
	}
	if ( ! empty( $about['translation_en'] ) ) {
		$data['translation']['text']['en'] = $about['translation_en'];
	}
	if ( ! empty( $about['translation_fa'] ) ) {
		$data['translation']['text']['fa'] = $about['translation_fa'];
	}
	if ( ! empty( $about['statement_en'] ) ) {
		$data['aiLab']['statement']['en'] = $about['statement_en'];
	}
	if ( ! empty( $about['statement_fa'] ) ) {
		$data['aiLab']['statement']['fa'] = $about['statement_fa'];
	}

	// Custom saved presets.
	if ( ! empty( $opt['presets'] ) && is_array( $opt['presets'] ) ) {
		foreach ( $opt['presets'] as $pr ) {
			if ( empty( $pr['colors'] ) || ! is_array( $pr['colors'] ) ) {
				continue;
			}
			$colors = array();
			foreach ( $defaults['palette'] as $key => $fallback ) {
				$colors[ $key ] = ( ! empty( $pr['colors'][ $key ] ) && sanitize_hex_color( $pr['colors'][ $key ] ) ) ? $pr['colors'][ $key ] : $fallback;
			}
			$data['presets'][] = array(
				'name'   => array(
					'en' => isset( $pr['name_en'] ) ? sanitize_text_field( $pr['name_en'] ) : 'Custom',
					'fa' => isset( $pr['name_fa'] ) ? sanitize_text_field( $pr['name_fa'] ) : 'سفارشی',
				),
				'colors' => $colors,
			);
		}
	}

	// Custom works from the MISO STUDIO Portfolio / Gallery managers (custom post type).
	$works = get_posts(
		array(
			'post_type'   => 'miso_work',
			'post_status' => 'publish',
			'numberposts' => -1,
			'orderby'     => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
		)
	);
	if ( $works ) {
		foreach ( $works as $w ) {
			$kind = get_post_meta( $w->ID, '_miso_kind', true );
			$kind = $kind ? $kind : 'project';
			$img  = get_the_post_thumbnail_url( $w->ID, 'large' );
			if ( ! $img ) {
				$img = get_post_meta( $w->ID, '_miso_image_url', true );
			}
			$title_en = get_the_title( $w );
			$title_fa = get_post_meta( $w->ID, '_miso_title_fa', true );
			$item     = array(
				'id'    => 'wp-' . $w->ID,
				'wpId'  => $w->ID,
				'kind'  => $kind,
				'order' => (int) $w->menu_order,
				'title' => array( 'en' => $title_en, 'fa' => $title_fa ? $title_fa : $title_en ),
				'image' => $img ? $img : '',
				'link'  => get_post_meta( $w->ID, '_miso_link', true ),
				'year'  => get_post_meta( $w->ID, '_miso_year', true ),
			);
			if ( 'photo' === $kind ) {
				$item['cat']    = get_post_meta( $w->ID, '_miso_cat', true );
				$item['client'] = get_post_meta( $w->ID, '_miso_client', true );
				$item['thumb']  = $img;
				$item['place']  = array( 'en' => get_post_meta( $w->ID, '_miso_place', true ), 'fa' => get_post_meta( $w->ID, '_miso_place', true ) );
				$item['desc']   = array( 'en' => get_post_meta( $w->ID, '_miso_desc', true ), 'fa' => get_post_meta( $w->ID, '_miso_desc_fa', true ) );
				$data['photos'][] = $item;
			} elseif ( 'graphic' === $kind || 'painting' === $kind ) {
				$target                = ( 'graphic' === $kind ) ? 'graphics' : 'paintings';
				$cat_en                = get_post_meta( $w->ID, '_miso_cat', true );
				$cat_fa                = get_post_meta( $w->ID, '_miso_cat_fa', true );
				$item['category']      = array( 'en' => $cat_en, 'fa' => $cat_fa ? $cat_fa : $cat_en );
				$item['desc']          = array( 'en' => get_post_meta( $w->ID, '_miso_desc', true ), 'fa' => get_post_meta( $w->ID, '_miso_desc_fa', true ) );
				$data[ $target ][]     = $item;
			} else {
				$cat_en      = get_post_meta( $w->ID, '_miso_cat', true );
				$cat_fa      = get_post_meta( $w->ID, '_miso_cat_fa', true );
				$status_en   = get_post_meta( $w->ID, '_miso_status_en', true );
				$status_fa   = get_post_meta( $w->ID, '_miso_status_fa', true );
				$tech        = get_post_meta( $w->ID, '_miso_tech', true );
				$item['draft']       = ( '1' === get_post_meta( $w->ID, '_miso_private', true ) );
				$item['statusKey']   = get_post_meta( $w->ID, '_miso_status_key', true ) ? get_post_meta( $w->ID, '_miso_status_key', true ) : 'live';
				$item['status']      = array( 'en' => $status_en ? $status_en : 'Live', 'fa' => $status_fa ? $status_fa : 'منتشرشده' );
				$item['category']    = array( 'en' => $cat_en, 'fa' => $cat_fa ? $cat_fa : $cat_en );
				$item['overview']    = array( 'en' => get_post_meta( $w->ID, '_miso_desc', true ), 'fa' => get_post_meta( $w->ID, '_miso_desc_fa', true ) );
				$item['role']        = array( 'en' => get_post_meta( $w->ID, '_miso_role', true ), 'fa' => get_post_meta( $w->ID, '_miso_role_fa', true ) );
				$item['process']     = array( 'en' => get_post_meta( $w->ID, '_miso_process', true ), 'fa' => get_post_meta( $w->ID, '_miso_process_fa', true ) );
				$item['tech']        = $tech ? array_map( 'trim', explode( ',', $tech ) ) : array();
				$item['features']    = array();
				$item['accent']      = '#7a5cff';
				$item['links']       = $item['link'] ? array( array( 'label' => array( 'en' => 'View Project', 'fa' => 'مشاهده پروژه' ), 'url' => $item['link'] ) ) : array();
				$data['projects'][]  = $item;
			}
		}
	}

	$data['wp'] = array( 'isWp' => true, 'home' => home_url( '/' ) );
	return $data;
}

/**
 * Inline CSS variables for the saved palette (prevents a color flash before JS runs).
 *
 * @return string
 */
function miso_inline_vars() {
	$data = miso_get_data();
	$map  = array(
		'bg' => '--bg', 'wall' => '--wall', 'wallLeft' => '--wall-left', 'floor' => '--floor',
		'furniture' => '--furniture', 'furnitureDark' => '--furniture-dark', 'window' => '--window',
		'windowSky' => '--window-sky', 'curtain' => '--curtain', 'osBg' => '--os-bg', 'osFrame' => '--os-frame',
		'osTitle' => '--os-title', 'ink' => '--ink', 'accent' => '--accent', 'accent2' => '--accent2',
		'text' => '--text', 'icon' => '--icon',
	);
	$css = '';
	foreach ( $map as $key => $var ) {
		if ( ! empty( $data['palette'][ $key ] ) ) {
			$css .= $var . ':' . $data['palette'][ $key ] . ';';
		}
	}
	$scale = isset( $data['typography']['scale'] ) ? max( 0.85, min( 1.25, (float) $data['typography']['scale'] ) ) : 1;
	$css  .= '--scale:' . $scale . ';';
	if ( isset( $data['typography']['font'] ) && 'sans' === $data['typography']['font'] ) {
		$css .= '--font-display:"Miso Sans","Miso Fa",system-ui,sans-serif;';
	}
	return ':root{' . $css . '}';
}
