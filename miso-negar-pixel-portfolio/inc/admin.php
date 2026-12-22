<?php
/**
 * MISO STUDIO — admin panel backend.
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Admin menu.
 */
function miso_studio_menu() {
	add_menu_page(
		'MISO STUDIO',
		'MISO STUDIO',
		'manage_options',
		'miso-studio',
		'miso_studio_page',
		'dashicons-art',
		3
	);
}
add_action( 'admin_menu', 'miso_studio_menu' );

/**
 * Admin assets.
 *
 * @param string $hook Current admin page.
 */
function miso_studio_assets( $hook ) {
	if ( 'toplevel_page_miso-studio' !== $hook ) {
		return;
	}
	$uri = get_template_directory_uri();
	wp_enqueue_media();
	wp_enqueue_style( 'miso-studio', $uri . '/assets/css/studio.css', array(), MISO_VERSION );
	wp_enqueue_script( 'miso-studio', $uri . '/assets/js/studio.js', array( 'jquery' ), MISO_VERSION, true );
	$data = miso_get_data();
	wp_localize_script(
		'miso-studio',
		'MISO_STUDIO',
		array(
			'defaults' => miso_defaults(),
			'current'  => array( 'palette' => $data['palette'], 'room' => $data['room'], 'sound' => $data['sound'], 'typography' => $data['typography'] ),
			'nonce'    => wp_create_nonce( 'miso_media' ),
		)
	);
}
add_action( 'admin_enqueue_scripts', 'miso_studio_assets' );

/**
 * Redirect back to a MISO STUDIO tab with a notice.
 *
 * @param string $tab     Tab key.
 * @param string $notice  Notice code.
 */
function miso_studio_redirect( $tab, $notice = 'saved' ) {
	wp_safe_redirect(
		add_query_arg(
			array( 'page' => 'miso-studio', 'tab' => rawurlencode( $tab ), 'miso_notice' => rawurlencode( $notice ) ),
			admin_url( 'admin.php' )
		)
	);
	exit;
}

/**
 * Split textarea input into trimmed non-empty lines.
 *
 * @param string $text Raw text.
 * @return array
 */
function miso_lines( $text ) {
	$rows = preg_split( '/\r\n|\r|\n/', (string) $text );
	$rows = array_map( 'trim', $rows );
	return array_values( array_filter( $rows, 'strlen' ) );
}

/**
 * Parse "a | b | c" lines into structured rows.
 *
 * @param string $text   Raw textarea.
 * @param array  $fields Field names in column order.
 * @return array
 */
function miso_parse_rows( $text, $fields ) {
	$rows = array();
	foreach ( miso_lines( $text ) as $line ) {
		$parts = array_map( 'trim', explode( '|', $line ) );
		$row   = array();
		$any   = false;
		foreach ( $fields as $i => $field ) {
			$val         = isset( $parts[ $i ] ) ? sanitize_text_field( $parts[ $i ] ) : '';
			$row[ $field ] = $val;
			if ( '' !== $val ) {
				$any = true;
			}
		}
		if ( $any ) {
			$rows[] = $row;
		}
	}
	return $rows;
}

/**
 * Save handler for the option tabs.
 */
function miso_studio_save() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You are not allowed to change these settings.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_save' );

	$tab  = isset( $_POST['tab'] ) ? sanitize_key( wp_unslash( $_POST['tab'] ) ) : 'general';
	$post = wp_unslash( $_POST );
	$opt  = miso_opt();
	$defs = miso_defaults();

	switch ( $tab ) {
		case 'general':
			$text_keys = array( 'siteName_en', 'siteName_fa', 'brandName', 'owner_en', 'owner_fa', 'title_en', 'title_fa', 'location_en', 'location_fa', 'availability_en', 'availability_fa', 'phone' );
			$gen       = array();
			foreach ( $text_keys as $key ) {
				$gen[ $key ] = isset( $post[ $key ] ) ? sanitize_text_field( $post[ $key ] ) : '';
			}
			foreach ( array( 'intro_en', 'intro_fa', 'bio_en', 'bio_fa' ) as $key ) {
				$gen[ $key ] = isset( $post[ $key ] ) ? sanitize_textarea_field( $post[ $key ] ) : '';
			}
			$gen['email']       = isset( $post['email'] ) ? sanitize_email( $post['email'] ) : '';
			$gen['website']     = isset( $post['website'] ) ? esc_url_raw( $post['website'] ) : '';
			$gen['galleryUrl']  = isset( $post['galleryUrl'] ) ? esc_url_raw( $post['galleryUrl'] ) : '';
			$gen['github']      = isset( $post['github'] ) ? esc_url_raw( $post['github'] ) : '';
			$gen['linkedin']    = isset( $post['linkedin'] ) ? esc_url_raw( $post['linkedin'] ) : '';
			$gen['defaultLang'] = ( isset( $post['defaultLang'] ) && 'fa' === $post['defaultLang'] ) ? 'fa' : 'en';
			$opt['general']     = $gen;
			break;

		case 'colors':
			$pal = array();
			foreach ( $defs['palette'] as $key => $unused ) {
				if ( isset( $post['palette'][ $key ] ) ) {
					$hex = sanitize_hex_color( $post['palette'][ $key ] );
					if ( $hex ) {
						$pal[ $key ] = $hex;
					}
				}
			}
			if ( $pal ) {
				$opt['palette'] = $pal;
			}
			break;

		case 'room':
			$allowed_actions = array( 'computer', 'library', 'moodboard', 'lamp', 'window', 'frame', 'contact', 'coffee', 'cat', 'plant', 'music', 'work', 'about', 'hello' );
			$objs            = array();
			if ( isset( $post['obj'] ) && is_array( $post['obj'] ) ) {
				foreach ( $post['obj'] as $key => $o ) {
					if ( ! is_array( $o ) || empty( $o['id'] ) ) {
						continue;
					}
					$action = isset( $o['action'] ) ? sanitize_key( $o['action'] ) : '';
					$objs[] = array(
						'id'       => sanitize_key( $o['id'] ),
						'label_en' => isset( $o['label_en'] ) ? sanitize_text_field( $o['label_en'] ) : '',
						'label_fa' => isset( $o['label_fa'] ) ? sanitize_text_field( $o['label_fa'] ) : $defs['room']['objects'][ $key ]['label']['fa'] ?? '',
						'hint_en'  => isset( $o['hint_en'] ) ? sanitize_text_field( $o['hint_en'] ) : '',
						'hint_fa'  => isset( $o['hint_fa'] ) ? sanitize_text_field( $o['hint_fa'] ) : '',
						'action'   => in_array( $action, $allowed_actions, true ) ? $action : 'library',
						'x'        => max( 0, min( 100, (float) ( $o['x'] ?? 0 ) ) ),
						'y'        => max( 0, min( 100, (float) ( $o['y'] ?? 0 ) ) ),
						'w'        => max( 1, min( 100, (float) ( $o['w'] ?? 8 ) ) ),
						'h'        => max( 1, min( 100, (float) ( $o['h'] ?? 8 ) ) ),
						'enabled'  => ! empty( $o['enabled'] ),
						'sprite'   => ! empty( $o['sprite'] ) ? esc_url_raw( $o['sprite'] ) : '',
						'link'     => ! empty( $o['link'] ) ? esc_url_raw( $o['link'] ) : '',
					);
				}
			}
			$opt['room'] = array(
				'background'      => isset( $post['background'] ) ? esc_url_raw( $post['background'] ) : '',
				'backgroundNight' => isset( $post['backgroundNight'] ) ? esc_url_raw( $post['backgroundNight'] ) : '',
				'objects'         => $objs,
			);
			$opt['roomstate'] = array(
				'phase'   => in_array( $post['phase'] ?? 'sunset', array( 'day', 'sunset', 'night' ), true ) ? $post['phase'] : 'sunset',
				'weather' => in_array( $post['weather'] ?? 'clear', array( 'clear', 'rain', 'snow' ), true ) ? $post['weather'] : 'clear',
				'lampOn'  => ! empty( $post['lampOn'] ),
			);
			break;

		case 'about':
			$about             = array();
			$about['experience'] = array();
			foreach ( miso_parse_rows( $post['experience'] ?? '', array( 'title_en', 'title_fa', 'meta_en', 'meta_fa', 'text_en', 'text_fa' ) ) as $row ) {
				$about['experience'][] = array(
					'title' => array( 'en' => $row['title_en'], 'fa' => $row['title_fa'] ? $row['title_fa'] : $row['title_en'] ),
					'meta'  => array( 'en' => $row['meta_en'], 'fa' => $row['meta_fa'] ? $row['meta_fa'] : $row['meta_en'] ),
					'text'  => array( 'en' => $row['text_en'], 'fa' => $row['text_fa'] ? $row['text_fa'] : $row['text_en'] ),
				);
			}
			$about['education'] = array();
			foreach ( miso_parse_rows( $post['education'] ?? '', array( 'title_en', 'title_fa', 'meta_en', 'meta_fa', 'text_en', 'text_fa' ) ) as $row ) {
				$about['education'][] = array(
					'title' => array( 'en' => $row['title_en'], 'fa' => $row['title_fa'] ? $row['title_fa'] : $row['title_en'] ),
					'meta'  => array( 'en' => $row['meta_en'], 'fa' => $row['meta_fa'] ? $row['meta_fa'] : $row['meta_en'] ),
					'text'  => array( 'en' => $row['text_en'], 'fa' => $row['text_fa'] ? $row['text_fa'] : $row['text_en'] ),
				);
			}
			$about['certificates'] = array();
			foreach ( miso_parse_rows( $post['certificates'] ?? '', array( 'title_en', 'title_fa', 'issuer', 'id', 'url' ) ) as $row ) {
				$url                     = $row['url'] ? esc_url_raw( $row['url'] ) : '';
				$about['certificates'][] = array(
					'title'  => array( 'en' => $row['title_en'], 'fa' => $row['title_fa'] ? $row['title_fa'] : $row['title_en'] ),
					'issuer' => $row['issuer'],
					'id'     => sanitize_text_field( $row['id'] ),
					'url'    => $url,
				);
			}
			$about['services'] = array();
			foreach ( miso_parse_rows( $post['services'] ?? '', array( 'title_en', 'title_fa', 'text_en', 'text_fa' ) ) as $row ) {
				$about['services'][] = array(
					'title' => array( 'en' => $row['title_en'], 'fa' => $row['title_fa'] ? $row['title_fa'] : $row['title_en'] ),
					'text'  => array( 'en' => $row['text_en'], 'fa' => $row['text_fa'] ? $row['text_fa'] : $row['text_en'] ),
				);
			}
			$about['values'] = array();
			foreach ( miso_parse_rows( $post['values'] ?? '', array( 'title_en', 'title_fa', 'text_en', 'text_fa' ) ) as $row ) {
				$about['values'][] = array(
					'title' => array( 'en' => $row['title_en'], 'fa' => $row['title_fa'] ? $row['title_fa'] : $row['title_en'] ),
					'text'  => array( 'en' => $row['text_en'], 'fa' => $row['text_fa'] ? $row['text_fa'] : $row['text_en'] ),
				);
			}
			$about['translation_en'] = sanitize_textarea_field( $post['translation_en'] ?? '' );
			$about['translation_fa'] = sanitize_textarea_field( $post['translation_fa'] ?? '' );
			$about['statement_en']   = sanitize_text_field( $post['statement_en'] ?? '' );
			$about['statement_fa']   = sanitize_text_field( $post['statement_fa'] ?? '' );
			$opt['about']            = $about;
			break;

		case 'sound':
			$fx_keys    = array( 'click', 'open', 'close', 'boot', 'notify', 'success', 'secret', 'object', 'menu' );
			$fx         = array();
			foreach ( $fx_keys as $fxk ) {
				$fx[ $fxk ] = isset( $post['fx'][ $fxk ] ) ? max( 0, min( 1, (float) $post['fx'][ $fxk ] ) ) : 0;
			}
			$opt['sound'] = array(
				'enabled'      => ! empty( $post['sound_enabled'] ),
				'master'       => max( 0, min( 1, (float) ( $post['master'] ?? 0.5 ) ) ),
				'music'        => ! empty( $post['music'] ),
				'musicVolume'  => max( 0, min( 1, (float) ( $post['musicVolume'] ?? 0.25 ) ) ),
				'fx'           => $fx,
			);
			break;

		case 'typography':
			$opt['typography'] = array(
				'font'      => ( isset( $post['font'] ) && 'sans' === $post['font'] ) ? 'sans' : 'pixel',
				'scale'     => max( 0.85, min( 1.25, (float) ( $post['scale'] ?? 1 ) ) ),
				'roomScale' => max( 0.8, min( 1.2, (float) ( $post['roomScale'] ?? 1 ) ) ),
			);
			break;

		case 'seo':
			$opt['seo'] = array(
				'title'       => sanitize_text_field( $post['seo_title'] ?? '' ),
				'description' => sanitize_textarea_field( $post['seo_description'] ?? '' ),
				'ogImage'     => esc_url_raw( $post['ogImage'] ?? '' ),
				'favicon'     => esc_url_raw( $post['favicon'] ?? '' ),
			);
			$gen = isset( $opt['general'] ) && is_array( $opt['general'] ) ? $opt['general'] : array();
			foreach ( array( 'github' => 'github', 'linkedin' => 'linkedin', 'website' => 'website', 'galleryUrl' => 'galleryUrl' ) as $field => $key ) {
				if ( isset( $post[ $field ] ) ) {
					$gen[ $key ] = esc_url_raw( $post[ $field ] );
				}
			}
			$opt['general'] = $gen;
			break;
	}

	update_option( 'miso_studio', $opt );
	miso_studio_redirect( $tab, 'saved' );
}
add_action( 'admin_post_miso_save', 'miso_studio_save' );

/**
 * Save a custom color preset.
 */
function miso_studio_save_preset() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_preset' );
	$post = wp_unslash( $_POST );
	$opt  = miso_opt();
	$defs = miso_defaults();
	$cols = array();
	foreach ( $defs['palette'] as $key => $unused ) {
		$hex = isset( $post['palette'][ $key ] ) ? sanitize_hex_color( $post['palette'][ $key ] ) : '';
		if ( $hex ) {
			$cols[ $key ] = $hex;
		}
	}
	if ( $cols ) {
		$presets   = isset( $opt['presets'] ) && is_array( $opt['presets'] ) ? $opt['presets'] : array();
		$presets[] = array(
			'name_en' => sanitize_text_field( $post['preset_name_en'] ?? 'Custom palette' ),
			'name_fa' => sanitize_text_field( $post['preset_name_fa'] ?? 'پالت سفارشی' ),
			'colors'  => $cols,
		);
		$opt['presets'] = array_slice( $presets, -12 );
		if ( ! empty( $post['set_active'] ) ) {
			$opt['palette'] = $cols;
		}
		update_option( 'miso_studio', $opt );
	}
	miso_studio_redirect( 'colors', 'preset' );
}
add_action( 'admin_post_miso_save_preset', 'miso_studio_save_preset' );

/**
 * Delete a custom preset.
 */
function miso_studio_delete_preset() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_delete_preset' );
	$index = isset( $_GET['index'] ) ? absint( $_GET['index'] ) : -1;
	$opt   = miso_opt();
	if ( isset( $opt['presets'][ $index ] ) ) {
		array_splice( $opt['presets'], $index, 1 );
		update_option( 'miso_studio', $opt );
	}
	miso_studio_redirect( 'colors', 'preset_deleted' );
}
add_action( 'admin_post_miso_delete_preset', 'miso_studio_delete_preset' );

/**
 * Reset palette to the Miso default.
 */
function miso_studio_reset_palette() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_reset_palette' );
	$opt = miso_opt();
	unset( $opt['palette'] );
	update_option( 'miso_studio', $opt );
	miso_studio_redirect( 'colors', 'reset' );
}
add_action( 'admin_post_miso_reset_palette', 'miso_studio_reset_palette' );

/**
 * Save a portfolio work (project, photo, graphic, painting).
 */
function miso_studio_save_work() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_save_work' );
	$post  = wp_unslash( $_POST );
	$id    = isset( $post['work_id'] ) ? absint( $post['work_id'] ) : 0;
	$kind  = isset( $post['kind'] ) ? sanitize_key( $post['kind'] ) : 'project';
	$kinds = array( 'project', 'photo', 'graphic', 'painting', 'uiux', 'webdev' );
	if ( ! in_array( $kind, $kinds, true ) ) {
		$kind = 'project';
	}
	$title = isset( $post['title'] ) ? sanitize_text_field( $post['title'] ) : '';
	if ( '' === $title ) {
		miso_studio_redirect( 'photo' === $kind ? 'gallery' : 'portfolio', 'error_title' );
	}
	$status = ( isset( $post['post_status'] ) && 'draft' === $post['post_status'] ) ? 'draft' : 'publish';
	$args   = array(
		'post_type'   => 'miso_work',
		'post_status' => $status,
		'post_title'  => $title,
		'menu_order'  => isset( $post['order'] ) ? absint( $post['order'] ) : 0,
	);
	if ( $id ) {
		$args['ID'] = $id;
		wp_update_post( $args );
	} else {
		$id = wp_insert_post( $args );
	}
	if ( ! $id || is_wp_error( $id ) ) {
		miso_studio_redirect( 'photo' === $kind ? 'gallery' : 'portfolio', 'error' );
	}
	$meta_map = array(
		'_miso_kind'      => $kind,
		'_miso_title_fa'  => 'title_fa',
		'_miso_cat'       => 'cat',
		'_miso_cat_fa'    => 'cat_fa',
		'_miso_client'    => 'client',
		'_miso_place'     => 'place',
		'_miso_desc'      => 'desc',
		'_miso_desc_fa'   => 'desc_fa',
		'_miso_link'      => 'link',
		'_miso_image_url' => 'image_url',
		'_miso_year'      => 'year',
		'_miso_status_key' => 'status_key',
		'_miso_status_en' => 'status_en',
		'_miso_status_fa' => 'status_fa',
		'_miso_role'      => 'role',
		'_miso_role_fa'   => 'role_fa',
		'_miso_process'   => 'process',
		'_miso_process_fa' => 'process_fa',
		'_miso_tech'      => 'tech',
	);
	foreach ( $meta_map as $meta_key => $field ) {
		$val = isset( $post[ $field ] ) ? $post[ $field ] : '';
		if ( in_array( $field, array( 'desc', 'desc_fa', 'process', 'process_fa' ), true ) ) {
			$val = sanitize_textarea_field( $val );
		} elseif ( in_array( $field, array( 'link', 'image_url' ), true ) ) {
			$val = esc_url_raw( $val );
		} else {
			$val = sanitize_text_field( $val );
		}
		update_post_meta( $id, $meta_key, $val );
	}
	update_post_meta( $id, '_miso_private', ! empty( $post['private'] ) ? '1' : '0' );
	$image_id = isset( $post['image_id'] ) ? absint( $post['image_id'] ) : 0;
	if ( $image_id ) {
		set_post_thumbnail( $id, $image_id );
	} else {
		delete_post_thumbnail( $id );
	}
	wp_set_object_terms( $id, $kind, 'miso_kind' );
	miso_studio_redirect( 'photo' === $kind ? 'gallery' : 'portfolio', 'saved_work' );
}
add_action( 'admin_post_miso_save_work', 'miso_studio_save_work' );

/**
 * Delete a portfolio work.
 */
function miso_studio_delete_work() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	$id = isset( $_GET['work'] ) ? absint( $_GET['work'] ) : 0;
	check_admin_referer( 'miso_delete_work_' . $id );
	if ( $id ) {
		wp_delete_post( $id, true );
	}
	miso_studio_redirect( 'gallery', 'deleted_work' );
}
add_action( 'admin_post_miso_delete_work', 'miso_studio_delete_work' );

/**
 * Export MISO STUDIO settings as a JSON backup.
 */
function miso_studio_export() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_export' );
	$payload = array(
		'plugin'  => 'miso-studio',
		'version' => MISO_VERSION,
		'date'    => gmdate( 'c' ),
		'option'  => miso_opt(),
	);
	nocache_headers();
	header( 'Content-Type: application/json; charset=utf-8' );
	header( 'Content-Disposition: attachment; filename="miso-studio-backup-' . gmdate( 'Ymd-His' ) . '.json"' );
	echo wp_json_encode( $payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES );
	exit;
}
add_action( 'admin_post_miso_export', 'miso_studio_export' );

/**
 * Import a JSON backup.
 */
function miso_studio_import() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_import' );
	if ( empty( $_FILES['miso_backup']['tmp_name'] ) || ! is_uploaded_file( $_FILES['miso_backup']['tmp_name'] ) ) {
		miso_studio_redirect( 'backup', 'error_import' );
	}
	$name = isset( $_FILES['miso_backup']['name'] ) ? sanitize_file_name( wp_unslash( $_FILES['miso_backup']['name'] ) ) : '';
	if ( 'json' !== strtolower( pathinfo( $name, PATHINFO_EXTENSION ) ) ) {
		miso_studio_redirect( 'backup', 'error_import' );
	}
	$raw = file_get_contents( $_FILES['miso_backup']['tmp_name'] ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	$try = json_decode( (string) $raw, true );
	if ( is_array( $try ) && isset( $try['option'] ) && is_array( $try['option'] ) ) {
		$try = $try['option'];
	}
	if ( ! is_array( $try ) ) {
		miso_studio_redirect( 'backup', 'error_import' );
	}
	$allowed = array( 'general', 'palette', 'presets', 'room', 'roomstate', 'about', 'sound', 'typography', 'seo' );
	$clean   = array();
	foreach ( $allowed as $key ) {
		if ( isset( $try[ $key ] ) && is_array( $try[ $key ] ) ) {
			$clean[ $key ] = $try[ $key ];
		}
	}
	update_option( 'miso_studio', $clean );
	miso_studio_redirect( 'backup', 'imported' );
}
add_action( 'admin_post_miso_import', 'miso_studio_import' );

/**
 * Reset all MISO STUDIO settings.
 */
function miso_studio_reset_all() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'miso' ), 403 );
	}
	check_admin_referer( 'miso_reset_all' );
	delete_option( 'miso_studio' );
	miso_studio_redirect( 'backup', 'reset_all' );
}
add_action( 'admin_post_miso_reset_all', 'miso_studio_reset_all' );

/**
 * Render the MISO STUDIO page.
 */
function miso_studio_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	require_once get_template_directory() . '/inc/admin-views.php';
	miso_studio_render_page();
}
