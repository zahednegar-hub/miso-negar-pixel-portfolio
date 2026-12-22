<?php
/**
 * Miso — Negar Pixel Portfolio theme bootstrap.
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MISO_VERSION', '1.0.0' );

require_once get_template_directory() . '/inc/helpers.php';

/**
 * Theme supports.
 */
function miso_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_image_size( 'miso-photo', 880, 1184, false );
	register_nav_menus( array( 'fallback' => __( 'Fallback menu', 'miso' ) ) );
}
add_action( 'after_setup_theme', 'miso_setup' );

/**
 * Register the Miso work post type and kind taxonomy.
 */
function miso_register_post_type() {
	register_post_type(
		'miso_work',
		array(
			'labels'       => array(
				'name'          => __( 'Miso Works', 'miso' ),
				'singular_name' => __( 'Miso Work', 'miso' ),
			),
			'public'       => false,
			'show_ui'      => false,
			'show_in_rest' => false,
			'supports'     => array( 'title', 'thumbnail' ),
			'menu_icon'    => 'dashicons-art',
		)
	);
	register_taxonomy(
		'miso_kind',
		'miso_work',
		array(
			'public'       => false,
			'show_ui'      => false,
			'show_in_rest' => false,
			'hierarchical' => true,
			'labels'       => array( 'name' => __( 'Miso Work Kind', 'miso' ) ),
		)
	);
}
add_action( 'init', 'miso_register_post_type' );

/**
 * Front-end assets.
 */
function miso_enqueue_assets() {
	$uri = get_template_directory_uri();
	if ( is_front_page() ) {
		wp_enqueue_style( 'miso-base', $uri . '/assets/css/miso.css', array(), MISO_VERSION );
		wp_enqueue_style( 'miso-ui', $uri . '/assets/css/miso-ui.css', array( 'miso-base' ), MISO_VERSION );
		wp_add_inline_style( 'miso-base', miso_inline_vars() );

		wp_enqueue_script( 'miso-core', $uri . '/assets/js/miso-core.js', array(), MISO_VERSION, true );
		wp_enqueue_script( 'miso-apps', $uri . '/assets/js/miso-apps.js', array( 'miso-core' ), MISO_VERSION, true );
		wp_enqueue_script( 'miso-os', $uri . '/assets/js/miso-os.js', array( 'miso-apps' ), MISO_VERSION, true );
		wp_localize_script( 'miso-core', 'MISO_DATA', miso_get_data() );
	} else {
		wp_enqueue_style( 'miso-fallback', get_stylesheet_uri(), array(), MISO_VERSION );
	}
}
add_action( 'wp_enqueue_scripts', 'miso_enqueue_assets' );

/**
 * SEO title on the front page.
 *
 * @param string $title Default title.
 * @return string
 */
function miso_document_title( $title ) {
	if ( is_front_page() ) {
		$data = miso_get_data();
		if ( ! empty( $data['seo']['title'] ) ) {
			return $data['seo']['title'];
		}
	}
	return $title;
}
add_filter( 'pre_get_document_title', 'miso_document_title' );

/**
 * Meta description, Open Graph, favicon and Schema markup.
 */
function miso_head_meta() {
	if ( ! is_front_page() ) {
		return;
	}
	$data = miso_get_data();
	$s    = $data['settings'];
	$seo  = $data['seo'];
	$desc = ! empty( $seo['description'] ) ? $seo['description'] : $s['intro']['en'];
	$img  = ! empty( $seo['ogImage'] ) ? $seo['ogImage'] : trailingslashit( get_template_directory_uri() ) . 'assets/img/projects/portrait-negar-zahed.jpg';

	echo "\n<meta name=\"description\" content=\"" . esc_attr( $desc ) . "\">\n";
	echo '<meta property="og:type" content="website">' . "\n";
	echo '<meta property="og:title" content="' . esc_attr( ! empty( $seo['title'] ) ? $seo['title'] : get_bloginfo( 'name' ) ) . '">' . "\n";
	echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n";
	echo '<meta property="og:url" content="' . esc_url( home_url( '/' ) ) . '">' . "\n";
	echo '<meta property="og:image" content="' . esc_url( $img ) . '">' . "\n";
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	echo '<meta name="theme-color" content="' . esc_attr( $data['palette']['bg'] ) . '">' . "\n";
	if ( ! empty( $seo['favicon'] ) ) {
		echo '<link rel="icon" href="' . esc_url( $seo['favicon'] ) . '">' . "\n";
	}
	$schema = array(
		'@context'    => 'https://schema.org',
		'@type'       => 'Person',
		'name'        => $s['owner']['en'],
		'alternateName' => $s['owner']['fa'],
		'jobTitle'    => 'UI/UX Designer, Digital Experience Designer, Web Designer, Frontend Developer, Visual Artist',
		'description' => $desc,
		'url'         => home_url( '/' ),
		'email'       => 'mailto:' . $s['email'],
		'knowsAbout'  => array( 'UI/UX Design', 'Web Design', 'Frontend Development', 'Graphic Design', 'Photography', 'WordPress', 'WebGL', 'Design Systems', 'AI-assisted workflow' ),
		'sameAs'      => array_values( array_filter( array( $s['website'], $s['github'], $s['galleryUrl'], $s['linkedin'] ) ) ),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
}
add_action( 'wp_head', 'miso_head_meta', 5 );

/**
 * Admin panel.
 */
if ( is_admin() ) {
	require_once get_template_directory() . '/inc/admin.php';
}

/**
 * Keep the fallback body clean.
 *
 * @param array $classes Body classes.
 * @return array
 */
function miso_body_class( $classes ) {
	if ( is_front_page() ) {
		$classes[] = 'miso-front';
	} else {
		$classes[] = 'miso-fallback-body';
	}
	return $classes;
}
add_filter( 'body_class', 'miso_body_class' );
