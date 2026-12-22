<?php
/**
 * Fallback header for WordPress pages (the front page renders the full Miso app).
 *
 * @package Miso
 */
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="miso-fallback">
	<header>
		<a class="logo" href="<?php echo esc_url( home_url( '/' ) ); ?>">MISO</a>
		<nav aria-label="<?php esc_attr_e( 'Fallback navigation', 'miso' ); ?>">
			<a class="btn" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Open the interactive room', 'miso' ); ?></a>
		</nav>
	</header>
	<main>
