<?php

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

var_dump($attributes);
?>

<div <?php echo get_block_wrapper_attributes(); ?> data-attributes="<?php echo esc_attr(json_encode($attributes)) ?>">
    <?php echo $content ?>
    <div class='wp-block-maes-container__background'></div>
</div>