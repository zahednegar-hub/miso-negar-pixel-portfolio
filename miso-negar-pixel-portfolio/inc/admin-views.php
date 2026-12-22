<?php
/**
 * MISO STUDIO — admin views.
 *
 * @package Miso
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Text input.
 */
function ms_text( $name, $value, $label, $hint = '', $type = 'text' ) {
	echo '<label class="ms-field"><span class="ms-label">' . esc_html( $label ) . '</span>';
	echo '<input type="' . esc_attr( $type ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
	if ( $hint ) {
		echo '<small>' . esc_html( $hint ) . '</small>';
	}
	echo '</label>';
}

/**
 * Textarea input.
 */
function ms_textarea( $name, $value, $label, $rows = 4, $hint = '' ) {
	echo '<label class="ms-field ms-field--wide"><span class="ms-label">' . esc_html( $label ) . '</span>';
	echo '<textarea name="' . esc_attr( $name ) . '" rows="' . (int) $rows . '" spellcheck="false">' . esc_textarea( $value ) . '</textarea>';
	if ( $hint ) {
		echo '<small>' . esc_html( $hint ) . '</small>';
	}
	echo '</label>';
}

/**
 * Image URL field with media library button.
 */
function ms_image( $name, $value, $label, $hint = '' ) {
	$id = 'ms-img-' . sanitize_key( $name );
	echo '<div class="ms-field ms-field--wide"><span class="ms-label">' . esc_html( $label ) . '</span>';
	echo '<div class="ms-media"><input type="text" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '" placeholder="https://... or upload">';
	echo '<button type="button" class="button miso-media-btn" data-target="' . esc_attr( $id ) . '">' . esc_html__( 'Choose image', 'miso' ) . '</button></div>';
	echo '<div class="ms-preview-img"><img src="' . esc_url( $value ? miso_url( $value ) : '' ) . '" alt="" ' . ( $value ? '' : 'hidden' ) . '"></div>';
	if ( $hint ) {
		echo '<small>' . esc_html( $hint ) . '</small>';
	}
	echo '</div>';
}

/** Tab labels. */
function ms_tabs() {
	return array(
		'general'    => array( 'General Settings', 'تنظیمات عمومی', '⚙' ),
		'colors'     => array( 'Color Studio', 'استودیو رنگ', '🎨' ),
		'room'       => array( 'Room Editor', 'ویرایشگر اتاق', '🛋' ),
		'portfolio'  => array( 'Portfolio Manager', 'مدیریت پورتفولیو', '🗂' ),
		'about'      => array( 'About & Resume', 'درباره و رزومه', '📄' ),
		'gallery'    => array( 'Gallery Manager', 'مدیریت گالری', '📷' ),
		'sound'      => array( 'Sound Studio', 'استودیو صدا', '♪' ),
		'typography' => array( 'Typography & Layout', 'تایپوگرافی و چیدمان', '🔤' ),
		'seo'        => array( 'SEO & Social', 'سئو و شبکه‌ها', '◎' ),
		'backup'     => array( 'Backup & Restore', 'پشتیبان و بازیابی', '⇅' ),
	);
}

/**
 * Render the whole MISO STUDIO page.
 */
function miso_studio_render_page() {
	$tabs    = ms_tabs();
	$current = isset( $_GET['tab'] ) ? sanitize_key( wp_unslash( $_GET['tab'] ) ) : 'general';
	if ( ! isset( $tabs[ $current ] ) ) {
		$current = 'general';
	}
	$notice = isset( $_GET['miso_notice'] ) ? sanitize_key( wp_unslash( $_GET['miso_notice'] ) ) : '';
	$data   = miso_get_data();
	$opt    = miso_opt();
	?>
	<div class="wrap miso-studio">
		<header class="ms-header">
			<div class="ms-brand">
				<span class="ms-logo">M</span>
				<div>
					<h1>MISO STUDIO</h1>
					<p><?php esc_html_e( 'Control room for the Miso pixel portfolio — colors, room, works, sound and SEO.', 'miso' ); ?> · اتاق فرمان پورتفولیوی میسو</p>
				</div>
			</div>
			<div class="ms-header-actions">
				<a class="button" href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'View site ↗', 'miso' ); ?></a>
				<span class="ms-version">v<?php echo esc_html( MISO_VERSION ); ?></span>
			</div>
		</header>

		<?php if ( $notice ) : ?>
			<div class="notice notice-success is-dismissible ms-notice"><p>
				<?php
				$messages = array(
					'saved'          => 'Settings saved. / تنظیمات ذخیره شد.',
					'preset'         => 'Preset saved. / پریست ذخیره شد.',
					'preset_deleted' => 'Preset deleted. / پریست حذف شد.',
					'reset'          => 'Palette restored to default. / پالت به حالت اولیه بازگشت.',
					'saved_work'     => 'Work saved. / اثر ذخیره شد.',
					'deleted_work'   => 'Work deleted. / اثر حذف شد.',
					'imported'       => 'Backup restored. / پشتیبان بازیابی شد.',
					'reset_all'      => 'All settings reset to defaults. / همه تنظیمات به حالت اولیه بازگشت.',
					'error_title'    => 'A title is required. / عنوان الزامی است.',
					'error_import'   => 'The backup file is not valid JSON. / فایل پشتیبان معتبر نیست.',
					'error'          => 'Could not save. / ذخیره نشد.',
				);
				echo esc_html( isset( $messages[ $notice ] ) ? $messages[ $notice ] : $notice );
				?>
			</p></div>
		<?php endif; ?>

		<nav class="ms-tabs" aria-label="MISO STUDIO tabs">
			<?php foreach ( $tabs as $key => $tab ) : ?>
				<a class="ms-tab<?php echo $key === $current ? ' is-active' : ''; ?>" href="<?php echo esc_url( admin_url( 'admin.php?page=miso-studio&tab=' . $key ) ); ?>">
					<span aria-hidden="true"><?php echo esc_html( $tab[2] ); ?></span>
					<b><?php echo esc_html( $tab[0] ); ?></b>
					<small><?php echo esc_html( $tab[1] ); ?></small>
				</a>
			<?php endforeach; ?>
		</nav>

		<div class="ms-panel">
			<?php
			switch ( $current ) {
				case 'general':
					ms_tab_general( $data );
					break;
				case 'colors':
					ms_tab_colors( $data, $opt );
					break;
				case 'room':
					ms_tab_room( $data );
					break;
				case 'portfolio':
					ms_tab_portfolio();
					break;
				case 'about':
					ms_tab_about( $data );
					break;
				case 'gallery':
					ms_tab_gallery();
					break;
				case 'sound':
					ms_tab_sound( $data );
					break;
				case 'typography':
					ms_tab_typography( $data );
					break;
				case 'seo':
					ms_tab_seo( $data );
					break;
				case 'backup':
					ms_tab_backup();
					break;
			}
			?>
		</div>
	</div>
	<?php
}

/**
 * Open a tab form.
 */
function ms_form_open( $tab, $action = 'miso_save' ) {
	echo '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" class="ms-form" data-tab="' . esc_attr( $tab ) . '">';
	echo '<input type="hidden" name="action" value="' . esc_attr( $action ) . '">';
	echo '<input type="hidden" name="tab" value="' . esc_attr( $tab ) . '">';
	wp_nonce_field( 'miso_save' );
}

/** Close a tab form with a save button. */
function ms_form_close( $label = 'Save changes' ) {
	echo '<div class="ms-actions"><button type="submit" class="button button-primary ms-save">' . esc_html( $label ) . ' · ذخیره</button></div></form>';
}

/* ---------------- 01 General ---------------- */
function ms_tab_general( $data ) {
	$s = $data['settings'];
	ms_form_open( 'general' );
	echo '<h2>01 · General Settings <small>تنظیمات عمومی</small></h2><div class="ms-grid">';
	ms_text( 'siteName_en', $s['siteName']['en'], 'Site name (EN)' );
	ms_text( 'siteName_fa', $s['siteName']['fa'], 'نام سایت (FA)' );
	ms_text( 'brandName', $s['brandName'], 'Brand name', 'The project name stays "Miso".' );
	ms_text( 'owner_en', $s['owner']['en'], 'Owner name (EN)' );
	ms_text( 'owner_fa', $s['owner']['fa'], 'نام (FA)' );
	ms_text( 'title_en', $s['title']['en'], 'Professional title (EN)' );
	ms_text( 'title_fa', $s['title']['fa'], 'عنوان حرفه‌ای (FA)' );
	ms_text( 'availability_en', $s['availability']['en'], 'Availability (EN)' );
	ms_text( 'availability_fa', $s['availability']['fa'], 'وضعیت همکاری (FA)' );
	ms_text( 'location_en', $s['location']['en'], 'Location (EN)' );
	ms_text( 'location_fa', $s['location']['fa'], 'موقعیت (FA)' );
	ms_text( 'email', $s['email'], 'Email', '', 'email' );
	ms_text( 'phone', $s['phone'], 'Phone' );
	ms_text( 'website', $s['website'], 'Website', '', 'url' );
	ms_text( 'galleryUrl', $s['galleryUrl'], 'N GALLERY URL', '', 'url' );
	ms_text( 'github', $s['github'], 'GitHub', '', 'url' );
	ms_text( 'linkedin', $s['linkedin'], 'LinkedIn (optional)', '', 'url' );
	ms_textarea( 'intro_en', $s['intro']['en'], 'Introduction (EN)', 2 );
	ms_textarea( 'intro_fa', $s['intro']['fa'], 'معرفی (FA)', 2 );
	ms_textarea( 'bio_en', $s['bio']['en'], 'Biography (EN)', 6 );
	ms_textarea( 'bio_fa', $s['bio']['fa'], 'زندگی‌نامه (FA)', 6 );
	echo '<label class="ms-field"><span class="ms-label">Default language / زبان پیش‌فرض</span><select name="defaultLang">';
	echo '<option value="en"' . selected( $data['defaultLang'], 'en', false ) . '>English (LTR)</option>';
	echo '<option value="fa"' . selected( $data['defaultLang'], 'fa', false ) . '>فارسی (RTL)</option>';
	echo '</select></label>';
	echo '</div>';
	ms_form_close();
}

/* ---------------- 02 Color Studio ---------------- */
function ms_tab_colors( $data, $opt ) {
	$labels = array(
		'bg' => 'Page background', 'wall' => 'Room wall (right)', 'wallLeft' => 'Room wall (left)', 'floor' => 'Floor',
		'furniture' => 'Furniture light', 'furnitureDark' => 'Furniture dark', 'window' => 'Window / sunset', 'windowSky' => 'Window sky',
		'curtain' => 'Curtains', 'osBg' => 'OS desktop', 'osFrame' => 'OS frame', 'osTitle' => 'OS title bar',
		'ink' => 'Ink / outlines', 'accent' => 'Accent', 'accent2' => 'Accent 2 (highlight)', 'text' => 'Text', 'icon' => 'Icons',
	);
	$pal     = $data['palette'];
	$default = miso_defaults()['palette'];
	?>
	<h2>02 · Color Studio <small>استودیو رنگ</small></h2>
	<p class="ms-lead">Change any color. The preview updates live before you save. Saved colors apply to the room stage, the OS and all windows. / رنگ‌ها را تغییر بده؛ پیش‌نمایش زنده به‌روز می‌شود.</p>

	<div class="ms-color-layout">
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="ms-form ms-color-form" data-color-form>
			<input type="hidden" name="action" value="miso_save">
			<input type="hidden" name="tab" value="colors">
			<?php wp_nonce_field( 'miso_save' ); ?>
			<div class="ms-swatches">
				<?php foreach ( $default as $key => $hex ) : ?>
					<label class="ms-swatch">
						<input type="color" name="palette[<?php echo esc_attr( $key ); ?>]" value="<?php echo esc_attr( $pal[ $key ] ?? $hex ); ?>" data-color-key="<?php echo esc_attr( $key ); ?>">
						<span><b><?php echo esc_html( $labels[ $key ] ?? $key ); ?></b><code data-hex-for="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $pal[ $key ] ?? $hex ); ?></code></span>
					</label>
				<?php endforeach; ?>
			</div>
			<div class="ms-actions">
				<button type="submit" class="button button-primary ms-save">Save palette · ذخیره پالت</button>
			</div>
		</form>

		<div class="ms-color-side">
			<div class="ms-live-preview" data-live-preview aria-hidden="true">
				<div class="ms-lp-bar"><i></i><i></i><i></i><span>Miso OS</span></div>
				<div class="ms-lp-stage">
					<div class="ms-lp-room" data-lp="wall">
						<div class="ms-lp-window" data-lp="window"><span data-lp="windowSky"></span></div>
						<div class="ms-lp-desk" data-lp="furniture"></div>
						<div class="ms-lp-sofa" data-lp="furnitureDark"></div>
						<div class="ms-lp-rug" data-lp="floor"></div>
					</div>
					<div class="ms-lp-os" data-lp="osFrame">
						<div class="ms-lp-osbar" data-lp="osTitle"></div>
						<div class="ms-lp-osbody" data-lp="osBg">
							<span class="ms-lp-btn" data-lp="accent2"></span>
							<span class="ms-lp-btn" data-lp="accent"></span>
							<span class="ms-lp-text" data-lp="text">Aa · نمونه متن</span>
						</div>
					</div>
				</div>
				<div class="ms-lp-foot"><span data-lp="bg">Miso</span> · palette preview</div>
			</div>

			<h3>Presets <small>پریست‌ها</small></h3>
			<div class="ms-presets">
				<?php foreach ( $data['presets'] as $i => $preset ) : ?>
					<button type="button" class="ms-preset" data-preset-colors="<?php echo esc_attr( wp_json_encode( $preset['colors'] ) ); ?>" title="Apply preview">
						<span class="ms-preset-dots">
							<?php foreach ( array( 'bg', 'wall', 'furniture', 'accent', 'osBg' ) as $k ) : ?>
								<i style="background:<?php echo esc_attr( $preset['colors'][ $k ] ?? '#ccc' ); ?>"></i>
							<?php endforeach; ?>
						</span>
						<?php echo esc_html( $preset['name']['en'] ); ?> · <?php echo esc_html( $preset['name']['fa'] ); ?>
					</button>
				<?php endforeach; ?>
			</div>

			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="ms-preset-form">
				<input type="hidden" name="action" value="miso_save_preset">
				<?php wp_nonce_field( 'miso_preset' ); ?>
				<?php foreach ( $default as $key => $hex ) : ?>
					<input type="hidden" name="palette[<?php echo esc_attr( $key ); ?>]" value="<?php echo esc_attr( $pal[ $key ] ?? $hex ); ?>" data-preset-mirror="<?php echo esc_attr( $key ); ?>">
				<?php endforeach; ?>
				<div class="ms-grid ms-grid--tight">
					<?php ms_text( 'preset_name_en', '', 'Preset name (EN)' ); ?>
					<?php ms_text( 'preset_name_fa', '', 'نام پریست (FA)' ); ?>
				</div>
				<label class="ms-check"><input type="checkbox" name="set_active" value="1" checked> Also apply as active palette / به‌عنوان پالت فعال ذخیره شود</label>
				<button type="submit" class="button">Save current colors as preset · ذخیره پریست</button>
			</form>

			<?php if ( ! empty( $opt['presets'] ) ) : ?>
				<div class="ms-custom-presets">
					<?php foreach ( $opt['presets'] as $i => $preset ) : ?>
						<span class="ms-custom-preset">
							<?php echo esc_html( $preset['name_en'] ?? 'Custom' ); ?>
							<a href="<?php echo esc_url( wp_nonce_url( admin_url( 'admin-post.php?action=miso_delete_preset&index=' . (int) $i ), 'miso_delete_preset' ) ); ?>" aria-label="Delete preset">✕</a>
						</span>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="ms-inline-form">
				<input type="hidden" name="action" value="miso_reset_palette">
				<?php wp_nonce_field( 'miso_reset_palette' ); ?>
				<button type="submit" class="button ms-danger">Reset to Miso default palette · بازگشت به پالت اولیه</button>
			</form>
		</div>
	</div>
	<?php
}

/* ---------------- 03 Room Editor ---------------- */
function ms_tab_room( $data ) {
	$room   = $data['room'];
	$phase  = $data['phase'];
	$weather = $data['weather'];
	$actions = array( 'computer' => 'Open Miso OS', 'library' => 'Open library', 'moodboard' => 'Open mood board', 'lamp' => 'Lamp / time of day', 'window' => 'Curtains & weather', 'frame' => 'Picture frame gallery', 'contact' => 'Contact window', 'coffee' => 'Availability', 'cat' => 'Cat interaction', 'plant' => 'Plant interaction', 'music' => 'Toggle music', 'work' => 'Open Work', 'about' => 'Open About', 'hello' => 'Open Contact' );
	ms_form_open( 'room' );
	echo '<h2>03 · Room Editor <small>ویرایشگر اتاق</small></h2><div class="ms-grid">';
	ms_image( 'background', $room['background'], 'Room background image / تصویر اتاق', 'Transparent WebP or PNG works best. Use the media library.' );
	ms_image( 'backgroundNight', $room['backgroundNight'], 'Night background (optional)' );
	echo '<label class="ms-field"><span class="ms-label">Default time of day</span><select name="phase">';
	foreach ( array( 'day' => 'Day', 'sunset' => 'Sunset', 'night' => 'Night' ) as $k => $v ) {
		echo '<option value="' . esc_attr( $k ) . '"' . selected( $phase, $k, false ) . '>' . esc_html( $v ) . '</option>';
	}
	echo '</select></label><label class="ms-field"><span class="ms-label">Default weather</span><select name="weather">';
	foreach ( array( 'clear' => 'Clear', 'rain' => 'Rain', 'snow' => 'Snow' ) as $k => $v ) {
		echo '<option value="' . esc_attr( $k ) . '"' . selected( $weather, $k, false ) . '>' . esc_html( $v ) . '</option>';
	}
	echo '</select></label><label class="ms-check"><input type="checkbox" name="lampOn" value="1"' . checked( ! empty( $data['lampOn'] ), true, false ) . '> Lamp on by default / چراغ روشن</label>';
	echo '</div>';
	echo '<h3>Interactive objects <small>اشیای قابل کلیک</small></h3>';
	echo '<p class="ms-lead">X / Y / W / H are percentages of the room image. Hover the room in the site to check positions.</p>';
	echo '<div class="ms-table-wrap"><table class="widefat striped ms-table ms-objects"><thead><tr><th>On</th><th>ID</th><th>Label EN / FA</th><th>Tooltip EN / FA</th><th>Action</th><th>X</th><th>Y</th><th>W</th><th>H</th><th>Sprite URL</th><th>Link</th></tr></thead><tbody>';
	foreach ( $room['objects'] as $i => $o ) {
		$n = 'obj[' . $i . ']';
		echo '<tr>';
		echo '<td><input type="checkbox" name="' . esc_attr( $n ) . '[enabled]" value="1"' . checked( $o['enabled'] ?? true, true, false ) . '><input type="hidden" name="' . esc_attr( $n ) . '[id]" value="' . esc_attr( $o['id'] ) . '"></td>';
		echo '<td><code>' . esc_html( $o['id'] ) . '</code></td>';
		echo '<td><input type="text" name="' . esc_attr( $n ) . '[label_en]" value="' . esc_attr( $o['label']['en'] ) . '" placeholder="EN"><input type="text" name="' . esc_attr( $n ) . '[label_fa]" value="' . esc_attr( $o['label']['fa'] ) . '" placeholder="FA"></td>';
		echo '<td><input type="text" name="' . esc_attr( $n ) . '[hint_en]" value="' . esc_attr( $o['hint']['en'] ) . '" placeholder="EN"><input type="text" name="' . esc_attr( $n ) . '[hint_fa]" value="' . esc_attr( $o['hint']['fa'] ) . '" placeholder="FA"></td>';
		echo '<td><select name="' . esc_attr( $n ) . '[action]">';
		foreach ( $actions as $ak => $av ) {
			echo '<option value="' . esc_attr( $ak ) . '"' . selected( $o['action'], $ak, false ) . '>' . esc_html( $av ) . '</option>';
		}
		echo '</select></td>';
		foreach ( array( 'x', 'y', 'w', 'h' ) as $coord ) {
			echo '<td><input type="number" step="0.5" class="small-text" name="' . esc_attr( $n ) . '[' . $coord . ']" value="' . esc_attr( $o[ $coord ] ) . '"></td>';
		}
		echo '<td><input type="text" name="' . esc_attr( $n ) . '[sprite]" value="' . esc_attr( $o['sprite'] ?? '' ) . '" placeholder="optional"></td>';
		echo '<td><input type="text" name="' . esc_attr( $n ) . '[link]" value="' . esc_attr( $o['link'] ?? '' ) . '" placeholder="optional"></td>';
		echo '</tr>';
	}
	echo '</tbody></table></div>';
	ms_form_close();
}

/* ---------------- Work form (portfolio + gallery) ---------------- */
function ms_work_form( $default_kind, $mode ) {
	$edit_id = isset( $_GET['edit'] ) ? absint( $_GET['edit'] ) : 0;
	$post    = $edit_id ? get_post( $edit_id ) : null;
	$is_edit = $post && 'miso_work' === $post->post_type;
	$meta    = static function ( $key, $fallback = '' ) use ( $is_edit, $edit_id ) {
		if ( ! $is_edit ) {
			return $fallback;
		}
		$v = get_post_meta( $edit_id, $key, true );
		return '' !== $v ? $v : $fallback;
	};
	$kind   = $is_edit ? ( get_post_meta( $edit_id, '_miso_kind', true ) ?: $default_kind ) : $default_kind;
	$img_id = $is_edit ? (int) get_post_thumbnail_id( $edit_id ) : 0;
	$img    = $img_id ? wp_get_attachment_image_url( $img_id, 'medium' ) : '';
	$cats   = array( 'fine-art' => 'Fine Art', 'portrait' => 'Portrait', 'fashion' => 'Fashion Editorial', 'architecture' => 'Architecture', 'landscape' => 'Landscape', 'still-life' => 'Still Life', 'product' => 'Product', 'creative-direction' => 'Creative Direction', 'commercial' => 'Commercial', 'artistic' => 'Artistic' );
	?>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="ms-form ms-work-form">
		<input type="hidden" name="action" value="miso_save_work">
		<input type="hidden" name="work_id" value="<?php echo esc_attr( $is_edit ? $edit_id : 0 ); ?>">
		<?php wp_nonce_field( 'miso_save_work' ); ?>
		<h3><?php echo $is_edit ? 'Edit work · ویرایش اثر' : 'Add new work · افزودن اثر جدید'; ?> <?php if ( $is_edit ) : ?><a class="button button-small" href="<?php echo esc_url( admin_url( 'admin.php?page=miso-studio&tab=' . ( 'photo' === $mode ? 'gallery' : 'portfolio' ) ) ); ?>">+ New</a><?php endif; ?></h3>
		<div class="ms-grid">
			<label class="ms-field"><span class="ms-label">Kind / نوع</span><select name="kind" data-kind-select>
				<?php
				$kinds = array( 'project' => 'Project / Case study', 'uiux' => 'UI/UX work', 'webdev' => 'Web development work', 'graphic' => 'Graphic design', 'painting' => 'Painting / Illustration', 'photo' => 'Photography (N GALLERY)' );
				foreach ( $kinds as $k => $v ) {
					echo '<option value="' . esc_attr( $k ) . '"' . selected( $kind, $k, false ) . '>' . esc_html( $v ) . '</option>';
				}
				?>
			</select></label>
			<?php ms_text( 'title', $is_edit ? get_the_title( $post ) : '', 'Title (EN) *' ); ?>
			<?php ms_text( 'title_fa', $meta( '_miso_title_fa' ), 'عنوان (FA)' ); ?>
			<?php ms_text( 'year', $meta( '_miso_year', (string) gmdate( 'Y' ) ), 'Year' ); ?>
			<?php ms_text( 'cat', $meta( '_miso_cat' ), 'Category (EN or slug for photos)' ); ?>
			<?php ms_text( 'cat_fa', $meta( '_miso_cat_fa' ), 'دسته‌بندی (FA)' ); ?>
			<?php
			echo '<label class="ms-field"><span class="ms-label">Photo category slug</span><select name="photo_cat_ignore" disabled><option>' . esc_html__( 'Use the Category field for photos: portrait, landscape, fine-art, fashion, architecture, still-life, product, commercial, artistic, creative-direction', 'miso' ) . '</option></select></label>';
			ms_text( 'client', $meta( '_miso_client' ), 'Client (photos)' );
			ms_text( 'place', $meta( '_miso_place' ), 'Place (photos)' );
			ms_text( 'link', $meta( '_miso_link' ), 'External link' );
			ms_text( 'order', $is_edit ? (string) $post->menu_order : '0', 'Order', '', 'number' );
			ms_text( 'status_key', $meta( '_miso_status_key', 'live' ), 'Status key (live / ongoing / concept / personal)' );
			ms_text( 'status_en', $meta( '_miso_status_en', 'Completed · Live' ), 'Status (EN)' );
			ms_text( 'status_fa', $meta( '_miso_status_fa', 'تکمیل‌شده · منتشرشده' ), 'وضعیت (FA)' );
			ms_text( 'role', $meta( '_miso_role' ), 'Role (EN)' );
			ms_text( 'role_fa', $meta( '_miso_role_fa' ), 'نقش (FA)' );
			ms_text( 'tech', $meta( '_miso_tech' ), 'Technologies', 'Comma separated: HTML, CSS, JavaScript' );
			?>
		</div>
		<div class="ms-grid">
			<?php ms_textarea( 'desc', $meta( '_miso_desc', $is_edit ? $post->post_content : '' ), 'Description / Overview (EN)', 4 ); ?>
			<?php ms_textarea( 'desc_fa', $meta( '_miso_desc_fa' ), 'توضیح (FA)', 4 ); ?>
			<?php ms_textarea( 'process', $meta( '_miso_process' ), 'Design process (EN)', 3 ); ?>
			<?php ms_textarea( 'process_fa', $meta( '_miso_process_fa' ), 'فرایند طراحی (FA)', 3 ); ?>
		</div>
		<div class="ms-grid">
			<div class="ms-field ms-field--wide"><span class="ms-label">Featured image / تصویر شاخص</span>
				<div class="ms-media">
					<input type="hidden" name="image_id" value="<?php echo esc_attr( $img_id ); ?>" data-image-id>
					<input type="text" name="image_url" value="<?php echo esc_attr( $meta( '_miso_image_url' ) ); ?>" placeholder="Image URL (or use the media library)">
					<button type="button" class="button miso-media-btn" data-target="work-image-id" data-image-id-target="1"><?php esc_html_e( 'Choose image', 'miso' ); ?></button>
				</div>
				<div class="ms-preview-img"><img src="<?php echo esc_url( $img ); ?>" alt="" data-image-preview <?php echo $img ? '' : 'hidden'; ?>></div>
			</div>
			<label class="ms-field"><span class="ms-label">Publish status</span><select name="post_status">
				<option value="publish"<?php selected( $is_edit ? $post->post_status : 'publish', 'publish' ); ?>>Published</option>
				<option value="draft"<?php selected( $is_edit ? $post->post_status : '', 'draft' ); ?>>Draft (hidden)</option>
			</select></label>
			<label class="ms-check"><input type="checkbox" name="private" value="1"<?php checked( $meta( '_miso_private' ) === '1', true ); ?>> Mark as private draft in portfolio (e.g. unconfirmed projects)</label>
		</div>
		<div class="ms-actions"><button type="submit" class="button button-primary ms-save"><?php echo $is_edit ? 'Update work · به‌روزرسانی' : 'Add work · افزودن اثر'; ?></button></div>
	</form>
	<?php
}

/**
 * List miso_work items.
 */
function ms_work_list( $kind_filter, $tab ) {
	$posts = get_posts(
		array(
			'post_type'   => 'miso_work',
			'post_status' => array( 'publish', 'draft' ),
			'numberposts' => -1,
			'orderby'     => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
		)
	);
	$posts = array_values(
		array_filter(
			$posts,
			static function ( $p ) use ( $kind_filter ) {
				$k = get_post_meta( $p->ID, '_miso_kind', true ) ?: 'project';
				if ( 'photo' === $kind_filter ) {
					return 'photo' === $k;
				}
				return 'photo' !== $k;
			}
		)
	);
	echo '<div class="ms-table-wrap"><table class="widefat striped ms-table"><thead><tr><th style="width:70px">Image</th><th>Title</th><th>Kind</th><th>Category</th><th>Order</th><th>Status</th><th style="width:150px">Actions</th></tr></thead><tbody>';
	if ( ! $posts ) {
		echo '<tr><td colspan="7">' . esc_html__( 'No custom works yet. The shipped default items stay active and are shown below on the site.', 'miso' ) . '</td></tr>';
	}
	foreach ( $posts as $p ) {
		$img  = get_the_post_thumbnail_url( $p->ID, 'thumbnail' );
		$kind = get_post_meta( $p->ID, '_miso_kind', true ) ?: 'project';
		$edit = admin_url( 'admin.php?page=miso-studio&tab=' . rawurlencode( $tab ) . '&edit=' . $p->ID ) . '#work-form';
		$del  = wp_nonce_url( admin_url( 'admin-post.php?action=miso_delete_work&work=' . $p->ID ), 'miso_delete_work_' . $p->ID );
		echo '<tr>';
		echo '<td>' . ( $img ? '<img src="' . esc_url( $img ) . '" alt="" style="width:56px;height:56px;object-fit:cover;border:1px solid #2b1a4a">' : '—' ) . '</td>';
		echo '<td><strong>' . esc_html( get_the_title( $p ) ) . '</strong></td>';
		echo '<td>' . esc_html( $kind ) . '</td>';
		echo '<td>' . esc_html( get_post_meta( $p->ID, '_miso_cat', true ) ) . '</td>';
		echo '<td>' . (int) $p->menu_order . '</td>';
		echo '<td>' . esc_html( 'publish' === $p->post_status ? 'Published' : 'Draft' ) . '</td>';
		echo '<td><a class="button button-small" href="' . esc_url( $edit ) . '">Edit</a> <a class="button button-small ms-danger" href="' . esc_url( $del ) . '" onclick="return confirm(\'Delete this work?\')">Delete</a></td>';
		echo '</tr>';
	}
	echo '</tbody></table></div>';
}

/* ---------------- 04 Portfolio Manager ---------------- */
function ms_tab_portfolio() {
	echo '<h2>04 · Portfolio Manager <small>مدیریت پورتفولیو</small></h2>';
	echo '<p class="ms-lead">Add projects, case studies, graphic work, illustrations and UI/UX or web work. Items are stored as WordPress posts (post type <code>miso_work</code>) and saved in the database.</p>';
	echo '<div id="work-form">';
	ms_work_form( 'project', 'portfolio' );
	echo '</div>';
	echo '<h3>Managed works <small>آثار مدیریت‌شده</small></h3>';
	ms_work_list( 'non-photo', 'portfolio' );
	echo '<p class="ms-lead">Shipped items in the theme data: ' . count( miso_get_data()['projects'] ) . ' projects, ' . count( miso_get_data()['graphics'] ) . ' graphic works. Draft projects (for example COFFEE SaaS / Cafe Raees) stay hidden until you publish them.</p>';
}

/* ---------------- 05 About & Resume ---------------- */
function ms_join_rows( $rows, $fields ) {
	$lines = array();
	foreach ( (array) $rows as $row ) {
		$parts = array();
		foreach ( $fields as $f ) {
			$v = $row;
			foreach ( explode( '.', $f ) as $seg ) {
				$v = is_array( $v ) && isset( $v[ $seg ] ) ? $v[ $seg ] : '';
			}
			$parts[] = str_replace( '|', '/', (string) $v );
		}
		$lines[] = implode( ' | ', $parts );
	}
	return implode( "\n", $lines );
}

function ms_tab_about( $data ) {
	$lib   = $data['library'];
	$about = isset( miso_opt()['about'] ) && is_array( miso_opt()['about'] ) ? miso_opt()['about'] : array();
	ms_form_open( 'about' );
	echo '<h2>05 · About & Resume <small>درباره و رزومه</small></h2>';
	echo '<p class="ms-lead">One item per line. Separate columns with <code>|</code>. Empty rows are ignored. Leave a field as-is to keep the information.</p>';
	ms_textarea( 'experience', ms_join_rows( $lib['experience'], array( 'title.en', 'title.fa', 'meta.en', 'meta.fa', 'text.en', 'text.fa' ) ), 'Experience — title EN | title FA | meta EN | meta FA | text EN | text FA', 6 );
	ms_textarea( 'education', ms_join_rows( $lib['education'], array( 'title.en', 'title.fa', 'meta.en', 'meta.fa', 'text.en', 'text.fa' ) ), 'Education — title EN | title FA | meta EN | meta FA | text EN | text FA', 6 );
	ms_textarea( 'certificates', ms_join_rows( $lib['certificates'], array( 'title.en', 'title.fa', 'issuer', 'id', 'url' ) ), 'Certificates — title EN | title FA | issuer | credential ID | verify URL', 8 );
	ms_textarea( 'services', ms_join_rows( $data['services'], array( 'title.en', 'title.fa', 'text.en', 'text.fa' ) ), 'Services — title EN | title FA | text EN | text FA', 6 );
	ms_textarea( 'values', ms_join_rows( $data['settings']['values'], array( 'title.en', 'title.fa', 'text.en', 'text.fa' ) ), 'Values — title EN | title FA | text EN | text FA', 5 );
	ms_text( 'statement_en', $data['aiLab']['statement']['en'], 'AI statement (EN)' );
	ms_text( 'statement_fa', $data['aiLab']['statement']['fa'], 'جمله هوش مصنوعی (FA)' );
	ms_textarea( 'translation_en', $data['translation']['text']['en'], 'Translation & language (EN)', 3 );
	ms_textarea( 'translation_fa', $data['translation']['text']['fa'], 'ترجمه و زبان (FA)', 3 );
	echo '<p class="ms-lead">Skills, design tools, development stack, interests and learning roadmap are part of the theme data file <code>data/base.json</code>. Certificates link directly to their real verification pages on academy.claude.com.</p>';
	ms_form_close();
}

/* ---------------- 06 Gallery Manager ---------------- */
function ms_tab_gallery() {
	$data  = miso_get_data();
	$total = 0;
	foreach ( $data['photos'] as $p ) {
		$total++;
	}
	echo '<h2>06 · Gallery Manager <small>مدیریت گالری</small></h2>';
	echo '<p class="ms-lead">' . esc_html( $total ) . ' photographs are live in N GALLERY inside the portfolio. The 28 shipped photos from your real gallery are kept in the theme. Add new photographs with the WordPress media library; set a category, caption and order. Upload and edit images in <a href="' . esc_url( admin_url( 'upload.php' ) ) . '">Media Library</a>.</p>';
	echo '<div id="work-form">';
	ms_work_form( 'photo', 'gallery' );
	echo '</div>';
	echo '<h3>Gallery photos managed here <small>عکس‌های مدیریت‌شده</small></h3>';
	ms_work_list( 'photo', 'gallery' );
	echo '<h3>Shipped N GALLERY catalogue <small>کاتالوگ پیش‌فرض</small></h3><div class="ms-table-wrap"><table class="widefat striped ms-table"><thead><tr><th style="width:64px"></th><th>Title</th><th>Category</th><th>Client</th><th>Year</th></tr></thead><tbody>';
	foreach ( $data['photos'] as $p ) {
		if ( ! empty( $p['wpId'] ) ) {
			continue;
		}
		$cat = is_array( $p['cat'] ) ? ( $p['cat']['en'] ?? '' ) : $p['cat'];
		echo '<tr><td><img src="' . esc_url( miso_url( $p['thumb'] ?? $p['image'] ) ) . '" alt="" style="width:48px;height:60px;object-fit:cover;border:1px solid #2b1a4a"></td>';
		echo '<td><strong>' . esc_html( $p['title']['en'] ) . '</strong> · ' . esc_html( $p['title']['fa'] ) . '</td><td>' . esc_html( $cat ) . '</td><td>' . esc_html( $p['client'] ?? '' ) . '</td><td>' . esc_html( (string) ( $p['year'] ?? '' ) ) . '</td></tr>';
	}
	echo '</tbody></table></div>';
}

/* ---------------- 07 Sound Studio ---------------- */
function ms_tab_sound( $data ) {
	$s  = $data['sound'];
	$fx = array( 'click' => 'Button click', 'open' => 'Window open', 'close' => 'Window close', 'boot' => 'Computer boot', 'notify' => 'Notification', 'success' => 'Success', 'secret' => 'Secret discovery', 'object' => 'Object interaction', 'menu' => 'Menu navigation' );
	ms_form_open( 'sound' );
	echo '<h2>07 · Sound Studio <small>استودیو صدا</small></h2><p class="ms-lead">All sounds are synthesized in the browser (Web Audio). No copyrighted audio is included. Visitors always start muted until they click or press a key.</p>';
	echo '<div class="ms-grid">';
	echo '<label class="ms-check"><input type="checkbox" name="sound_enabled" value="1"' . checked( ! empty( $s['enabled'] ), true, false ) . '> Sound enabled by default / صدا فعال</label>';
	echo '<label class="ms-check"><input type="checkbox" name="music" value="1"' . checked( ! empty( $s['music'] ), true, false ) . '> Optional background music (off by default) / موسیقی اختیاری</label>';
	echo '<label class="ms-field"><span class="ms-label">Master volume</span><input type="range" name="master" min="0" max="1" step="0.05" value="' . esc_attr( $s['master'] ) . '"></label>';
	echo '<label class="ms-field"><span class="ms-label">Music volume</span><input type="range" name="musicVolume" min="0" max="1" step="0.05" value="' . esc_attr( $s['musicVolume'] ?? 0.25 ) . '"></label>';
	echo '</div><h3>Effects volume <small>صدای افکت‌ها</small></h3><div class="ms-grid">';
	foreach ( $fx as $key => $label ) {
		$val = isset( $s['fx'][ $key ] ) ? $s['fx'][ $key ] : 1;
		echo '<label class="ms-field"><span class="ms-label">' . esc_html( $label ) . '</span><input type="range" name="fx[' . esc_attr( $key ) . ']" min="0" max="1" step="0.05" value="' . esc_attr( $val ) . '"></label>';
	}
	echo '</div>';
	ms_form_close();
}

/* ---------------- 08 Typography & Layout ---------------- */
function ms_tab_typography( $data ) {
	$t = $data['typography'];
	ms_form_open( 'typography' );
	echo '<h2>08 · Typography & Layout <small>تایپوگرافی و چیدمان</small></h2><p class="ms-lead">Pixel font: Press Start 2P for headings and UI with Instrument Sans for body. Sans mode uses Instrument Sans for headings too. Persian always uses Vazirmatn.</p><div class="ms-grid">';
	echo '<label class="ms-field"><span class="ms-label">Display font / فونت نمایشی</span><select name="font">';
	echo '<option value="pixel"' . selected( $t['font'] ?? 'pixel', 'pixel', false ) . '>Pixel — Press Start 2P + Instrument Sans</option>';
	echo '<option value="sans"' . selected( $t['font'] ?? 'pixel', 'sans', false ) . '>Clean — Instrument Sans</option>';
	echo '</select></label>';
	echo '<label class="ms-field"><span class="ms-label">Text scale / مقیاس متن</span><input type="range" name="scale" min="0.85" max="1.25" step="0.05" value="' . esc_attr( $t['scale'] ?? 1 ) . '"></label>';
	echo '<label class="ms-field"><span class="ms-label">Room scale factor / مقیاس اتاق</span><input type="range" name="roomScale" min="0.8" max="1.2" step="0.05" value="' . esc_attr( $t['roomScale'] ?? 1 ) . '"></label>';
	echo '</div>';
	echo '<p class="ms-lead">Responsive breakpoints are built in: 1440, 1280, 768, 390 and 360 px. The room uses an aspect-ratio stage and touch targets grow on small screens. Reduced-motion preferences are respected automatically.</p>';
	ms_form_close();
}

/* ---------------- 09 SEO & Social ---------------- */
function ms_tab_seo( $data ) {
	$seo = $data['seo'];
	$s   = $data['settings'];
	ms_form_open( 'seo' );
	echo '<h2>09 · SEO & Social <small>سئو و شبکه‌های اجتماعی</small></h2><div class="ms-grid">';
	ms_text( 'seo_title', $seo['title'] ?? '', 'Meta title' );
	ms_textarea( 'seo_description', $seo['description'] ?? '', 'Meta description', 3 );
	ms_image( 'ogImage', $seo['ogImage'] ?? '', 'Open Graph image' );
	ms_image( 'favicon', $seo['favicon'] ?? '', 'Favicon' );
	ms_text( 'github', $s['github'], 'GitHub URL', '', 'url' );
	ms_text( 'linkedin', $s['linkedin'], 'LinkedIn URL (optional)', '', 'url' );
	ms_text( 'website', $s['website'], 'Website URL', '', 'url' );
	ms_text( 'galleryUrl', $s['galleryUrl'], 'N GALLERY URL', '', 'url' );
	echo '</div><p class="ms-lead">Schema.org Person markup, Open Graph and Twitter cards are printed on the front page. Social links also appear in the Contact windows.</p>';
	ms_form_close();
}

/* ---------------- 10 Backup ---------------- */
function ms_tab_backup() {
	echo '<h2>10 · Backup & Restore <small>پشتیبان‌گیری و بازیابی</small></h2>';
	echo '<p class="ms-lead">Settings are stored in the WordPress option <code>miso_studio</code>, so they survive theme deactivation. Portfolio and gallery items are stored as WordPress posts. Back up or restore the MISO STUDIO settings here.</p>';
	echo '<div class="ms-backup-grid">';
	echo '<div class="ms-card"><h3>Export / خروجی</h3><p>Download a JSON file with the current colors, room, sound, typography, SEO and about settings.</p><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '"><input type="hidden" name="action" value="miso_export">';
	wp_nonce_field( 'miso_export' );
	echo '<button type="submit" class="button button-primary">Download backup JSON · دریافت پشتیبان</button></form></div>';
	echo '<div class="ms-card"><h3>Import / بازیابی</h3><p>Upload a previously exported MISO STUDIO JSON file.</p><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" enctype="multipart/form-data"><input type="hidden" name="action" value="miso_import">';
	wp_nonce_field( 'miso_import' );
	echo '<input type="file" name="miso_backup" accept="application/json,.json" required> <button type="submit" class="button">Restore backup · بازیابی</button></form></div>';
	echo '<div class="ms-card ms-card--danger"><h3>Reset / بازنشانی</h3><p>Reset every MISO STUDIO setting to the shipped Miso defaults. Custom works in the Portfolio and Gallery managers are not deleted.</p><form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" onsubmit="return confirm(\'Reset all MISO STUDIO settings?\')"><input type="hidden" name="action" value="miso_reset_all">';
	wp_nonce_field( 'miso_reset_all' );
	echo '<button type="submit" class="button ms-danger">Reset all settings · بازنشانی همه تنظیمات</button></form></div>';
	echo '</div>';
}
