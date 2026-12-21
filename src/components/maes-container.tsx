import { ContainerAttributes } from '../types/container_types'
import MAESContainerBackground from './maes-container-background'

interface Props {
	attributes: ContainerAttributes
	children: React.ReactNode
}

function MAESContainer({ attributes, children }: Props) {
	return (
		<div className='maes-container__container'>
			{children}
			{attributes.backgrounds.map((item, index) => {
				return <MAESContainerBackground attributes={attributes} index={index} />
			})}
		</div>
	)
}

export default MAESContainer
