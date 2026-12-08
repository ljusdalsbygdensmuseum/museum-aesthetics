import { MAESCollage } from './maes-collage'

import type { CollageImage } from '../types/collage_banner_types'

interface Props {
	background: CollageImage
	imgs: CollageImage[]
	children: React.ReactNode
}

export function MAESCollageBanner({ background, imgs, children }: Props) {
	return (
		<div className='maes-collage-banner'>
			<div className='maes-collage-banner-content'>
				<>{children}</>
			</div>

			{background != null || imgs.length ? (
				<MAESCollage background={background} imgs={imgs} />
			) : (
				''
			)}
		</div>
	)
}
