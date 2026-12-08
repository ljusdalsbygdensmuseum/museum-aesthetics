<?php

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>

<div <?php echo get_block_wrapper_attributes(); ?> data-attributes="<?php echo esc_attr(json_encode($attributes)) ?>">
    <div class='maes-collage-banner'>
        <div class='maes-collage-banner-content'>
            <?php echo $content ?>
        </div>
        <div class='wp-block-maes-collage-banner__background'></div>
    </div>

</div>