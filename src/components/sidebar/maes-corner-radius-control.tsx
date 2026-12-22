import { __ } from '@wordpress/i18n'
import {
	cornerBottomLeft,
	cornerBottomRight,
	cornerTopLeft,
	cornerTopRight,
	cornerAll,
	link,
} from '@wordpress/icons'
import { ContainerBackground } from '../../types/container_types'

interface Props {
	attribute: ContainerBackground
	setBackground: (item: ContainerBackground, index: number) => void
	index: number
	direction: 'top' | 'bottom' | 'left' | 'right' | 'all'
}

function CornerRadiusControl({
	attribute,
	setBackground,
	index,
	direction,
}: Props) {
	const corner = attribute

	return <p>test</p>
}

export default CornerRadiusControl
