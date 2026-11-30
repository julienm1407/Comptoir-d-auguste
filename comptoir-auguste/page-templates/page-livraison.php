<?php
/**
 * Template Name: Livraison
 *
 * @package Comptoir_Auguste
 */

get_header();
$video = ca_brand('video/livraison-reel.mp4');
?>
<?php get_template_part('template-parts/components/page', 'hero', [
	'title' => __('Livraison', 'comptoir-auguste'),
	'text'  => __('Auguste vient jusqu’à vous', 'comptoir-auguste'),
]); ?>

<div class="container section <?php echo esc_attr(ca_class('page-livraison', 'page')); ?>">
	<div class="<?php echo esc_attr(ca_class('page-livraison', 'main')); ?>">
		<div class="<?php echo esc_attr(ca_class('page-livraison', 'videoBlock')); ?>">
			<div class="<?php echo esc_attr(ca_class('page-livraison', 'videoFrame')); ?>">
				<video
					class="<?php echo esc_attr(ca_class('page-livraison', 'video')); ?>"
					controls
					playsinline
					preload="metadata"
					aria-label="<?php esc_attr_e('Présentation de la livraison Comptoir d’Auguste', 'comptoir-auguste'); ?>"
				>
					<source src="<?php echo esc_url($video); ?>" type="video/mp4">
				</video>
			</div>
		</div>
	</div>

	<aside class="<?php echo esc_attr(ca_class('page-livraison', 'info')); ?>">
		<h2><?php esc_html_e('Informations', 'comptoir-auguste'); ?></h2>
		<ul>
			<li><strong><?php esc_html_e('Modes', 'comptoir-auguste'); ?></strong><span><?php esc_html_e('Livraison directe Auguste', 'comptoir-auguste'); ?></span></li>
			<li><strong><?php esc_html_e('Zones', 'comptoir-auguste'); ?></strong><span><?php esc_html_e('Six-Fours-les-Plages & La Seyne-sur-Mer', 'comptoir-auguste'); ?></span></li>
			<li><strong><?php esc_html_e('Horaires', 'comptoir-auguste'); ?></strong><span><?php esc_html_e('Lun–Ven 11h–14h / 18h30–20h30', 'comptoir-auguste'); ?></span></li>
			<li><strong><?php esc_html_e('Frais de livraison', 'comptoir-auguste'); ?></strong><span><?php esc_html_e('1,99 €', 'comptoir-auguste'); ?></span></li>
		</ul>
		<p class="<?php echo esc_attr(ca_class('page-livraison', 'note')); ?>">
			<?php esc_html_e('Commandez en ligne : on prépare, on livre — la même carte, faite maison.', 'comptoir-auguste'); ?>
		</p>
		<div class="<?php echo esc_attr(ca_class('page-livraison', 'actions')); ?>">
			<a class="<?php echo esc_attr(ca_class('Button', 'button', 'primary', 'lg')); ?>" href="<?php echo esc_url(ca_order_url()); ?>">
				<?php esc_html_e('Voir la carte et commander', 'comptoir-auguste'); ?>
			</a>
		</div>
	</aside>
</div>
<?php
get_footer();
