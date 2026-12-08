<?php

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>

<div <?php echo get_block_wrapper_attributes(); ?> data-attributes="<?php echo esc_attr(json_encode($attributes)) ?>">
    <div class='maes-container__container'>
        <?php echo $content ?>
        <div class='wp-block-maes-container__background'></div>
    </div>

</div>