<?php
/**
 * Front page: the Miso interactive pixel room and portfolio app.
 *
 * The app is rendered by assets/js/miso-core.js, miso-apps.js and miso-os.js.
 * The data comes from data/*.json, MISO STUDIO settings and the miso_work post type.
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$miso_data = miso_get_data();
$miso_s    = $miso_data['settings'];
$miso_lang = ( isset( $_GET['lang'] ) && 'fa' === sanitize_key( wp_unslash( $_GET['lang'] ) ) ) ? 'fa' : $miso_data['defaultLang'];
get_header();
?>
<div id="miso-app" class="miso" data-lang="<?php echo esc_attr( $miso_lang ); ?>"></div>
<noscript>
	<div class="nojs">
		<h1>Miso — <?php echo esc_html( $miso_s['owner']['en'] ); ?></h1>
		<p><?php echo esc_html( $miso_s['title']['en'] ); ?></p>
		<p><?php echo esc_html( $miso_s['intro']['en'] ); ?></p>
		<p><?php echo esc_html( $miso_s['bio']['en'] ); ?></p>
		<h2>Projects</h2>
		<ul>
		<?php foreach ( $miso_data['projects'] as $miso_p ) : ?>
			<?php if ( ! empty( $miso_p['draft'] ) ) : ?>
				<?php continue; ?>
			<?php endif; ?>
			<li>
				<strong><?php echo esc_html( $miso_p['title']['en'] ); ?></strong> — <?php echo esc_html( $miso_p['category']['en'] ); ?>
				<?php if ( ! empty( $miso_p['links'][0]['url'] ) ) : ?>
					<a href="<?php echo esc_url( $miso_p['links'][0]['url'] ); ?>"><?php esc_html_e( 'View project', 'miso' ); ?></a>
				<?php endif; ?>
			</li>
		<?php endforeach; ?>
		</ul>
		<h2>Contact</h2>
		<p>
			<a href="mailto:<?php echo esc_attr( $miso_s['email'] ); ?>"><?php echo esc_html( $miso_s['email'] ); ?></a> ·
			<a href="<?php echo esc_url( $miso_s['github'] ); ?>">GitHub</a> ·
			<a href="<?php echo esc_url( $miso_s['galleryUrl'] ); ?>">N GALLERY</a>
		</p>
		<p><?php esc_html_e( 'This interactive experience needs JavaScript. Please enable JavaScript to enter the pixel room.', 'miso' ); ?></p>
	</div>
</noscript>
<?php
get_footer();
