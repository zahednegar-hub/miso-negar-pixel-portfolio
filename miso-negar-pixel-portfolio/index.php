<?php
/**
 * Fallback template for WordPress pages, posts and archives.
 * The interactive portfolio lives on the front page (front-page.php).
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

if ( have_posts() ) :
	while ( have_posts() ) :
		the_post();
		?>
		<article <?php post_class(); ?>>
			<h1><?php the_title(); ?></h1>
			<div class="entry-content"><?php the_content(); ?></div>
		</article>
		<?php
	endwhile;
	the_posts_pagination();
else :
	?>
	<article>
		<h1><?php esc_html_e( 'Nothing here yet', 'miso' ); ?></h1>
		<p><?php esc_html_e( 'Go back to the Miso room to explore the portfolio.', 'miso' ); ?></p>
	</article>
	<?php
endif;

get_footer();
