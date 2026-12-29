import { useEffect, useRef, useState } from 'react'
import { ContainerAttributes } from '../types/container_types'
import { useWindowSize } from '@reactuses/core'

interface Props {
	attributes: ContainerAttributes
	index: number
}

function MAESContainerBackground({ attributes, index }: Props) {
	const invertMeasurement = (value: String | undefined) => {
		if (value) {
			return value.includes('-') ? value.slice(1) : `-${value}`
		}
		return value
	}

	const bgAttributes = attributes.backgrounds[index]

	const border = bgAttributes.border
	const corner = bgAttributes.corner
	const offset = bgAttributes.offset
	const fade = bgAttributes.fade
	const shadow = bgAttributes.shadow

	const { width, height } = useWindowSize()

	const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
	const [xPos, setXPos] = useState(0)

	const contanierRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (contanierRef.current) {
			setDimensions({
				width: contanierRef.current.getBoundingClientRect().width,
				height: contanierRef.current.getBoundingClientRect().height,
			})
			setXPos(contanierRef.current.getBoundingClientRect().x)
		}
	}, [width])

	let backgroundWidth = '100vw'
	let backgroundPosition = '50%'
	let backgroundTranslation = '0'

	if (attributes.inColumn.atBeg && !attributes.inColumn.atEnd) {
		backgroundWidth = `${xPos + dimensions.width}px`
		backgroundPosition = `-${xPos}px`
		backgroundTranslation = '0'
	}
	if (!attributes.inColumn.atBeg && attributes.inColumn.atEnd) {
		backgroundWidth = `(100vw - ${xPos}px)`
		backgroundPosition = '0'
		backgroundTranslation = '0'
	}
	if (
		width <= 782 &&
		bgAttributes.fullWidth &&
		attributes.inColumn.isStackedOnMobile
	) {
		backgroundWidth = '100vw'
		backgroundPosition = '50%'
		backgroundTranslation = '-50%'
	}

	//Width when full width
	//Making the angle go from 0-360 to 0-90-0-90-0 for the trigonometry to function
	const angleRange = bgAttributes.rotation / 90

	let angle = angleRange * 90

	if (angleRange > 1 && angleRange <= 2) {
		angle = (1 - (angleRange - 1)) * 90
	}
	if (angleRange > 2 && angleRange <= 3) {
		angle = (angleRange - 2) * 90
	}
	if (angleRange > 3 && angleRange <= 4) {
		angle = (1 - (angleRange - 3)) * 90
	}

	//Said trigonometry, soh cah toa formula
	const calculatedWidth = `calc((${backgroundWidth} / cos(${angle}deg) + (tan(${angle}deg)*(${dimensions.height}px + ${offset.top} + ${offset.bottom})))`

	const offsetStyle = offset.multiple
		? {
				left: offset.left ? invertMeasurement(offset.left) : 0,
				right: offset.right ? invertMeasurement(offset.right) : 0,
				top: offset.top ? invertMeasurement(offset.top) : 0,
				bottom: offset.bottom ? invertMeasurement(offset.bottom) : 0,
			}
		: {
				left: offset.left ? invertMeasurement(offset.all) : 0,
				right: offset.right ? invertMeasurement(offset.all) : 0,
				top: offset.top ? invertMeasurement(offset.all) : 0,
				bottom: offset.bottom ? invertMeasurement(offset.all) : 0,
			}

	const widthStyle = bgAttributes.fullWidth
		? {
				width: calculatedWidth,
				left: backgroundPosition,
			}
		: {
				transformOrigin: 'center',
			}

	const backgroundStyle =
		bgAttributes.background.cat === 2
			? {
					background: 'blue',
				}
			: {
					background: bgAttributes.background.cat
						? bgAttributes.background.gradient
						: bgAttributes.background.color,
				}

	const borderStyle = border.multiple
		? {
				borderLeft: !bgAttributes.fullWidth
					? `${border.left?.width} ${border.left?.style} ${border.left?.color}`
					: '',
				borderRight: !bgAttributes.fullWidth
					? `${border.right?.width} ${border.right?.style} ${border.right?.color}`
					: '',
				borderTop: `${border.top?.width} ${border.top?.style} ${border.top?.color}`,
				borderBottom: `${border.bottom?.width} ${border.bottom?.style} ${border.bottom?.color}`,
			}
		: {
				border: `${border.all?.width} ${border.all?.style} ${border.all?.color}`,
			}

	const cornerStyle = corner.multiple
		? {
				borderRadius: `${corner.topLeft.size} ${corner.topRight.size} ${corner.bottomRight.size} ${corner.bottomLeft.size}`,
			}
		: {
				borderRadius: corner.all.size,
			}

	return (
		<div
			ref={contanierRef}
			className='maes-container__background-wrap'
			style={
				shadow.toggle
					? {
							filter: `drop-shadow(${shadow.horizontal} ${shadow.vertical} ${shadow.size} ${shadow.color})`,
						}
					: {}
			}
		>
			<div
				className='maes-container__background'
				style={{
					opacity: bgAttributes.opacity / 100,

					transform: `rotate(${bgAttributes.rotation}deg) ${
						bgAttributes.fullWidth &&
						!attributes.inColumn.atBeg &&
						!attributes.inColumn.atEnd
							? `translate(-50%)`
							: `translate(${backgroundTranslation})`
					}`,
					transformOrigin: 'left',

					...offsetStyle,

					...widthStyle,

					...backgroundStyle,

					...borderStyle,

					...cornerStyle,

					maskImage: `${
						fade.multiple
							? `linear-gradient(
								90deg,
								rgba(0, 0, 0, 0) 0%,
								rgba(0, 0, 0, 1) ${fade.left ? fade.left : 0}%,
								rgba(0, 0, 0, 1) ${100 - (fade.right ? fade.right : 0)}%,
								rgba(0, 0, 0, 0) 100%
							), 
							linear-gradient(
								rgba(0, 0, 0, 0) 0%,
								rgba(0, 0, 0, 1) ${fade.top ? fade.top : 0}%,
								rgba(0, 0, 0, 1) ${100 - (fade.bottom ? fade.bottom : 0)}%,
								rgba(0, 0, 0, 0) 100%
							)`
							: `linear-gradient(
								90deg,
								rgba(0, 0, 0, 0) 0%,
								rgba(0, 0, 0, 1) ${(fade.all ? fade.all : 0) / 2}%,
								rgba(0, 0, 0, 1) ${100 - (fade.all ? fade.all : 0) / 2}%,
								rgba(0, 0, 0, 0) 100%
							), 
							linear-gradient(
								rgba(0, 0, 0, 0) 0%,
								rgba(0, 0, 0, 1) ${(fade.all ? fade.all : 0) / 2}%,
								rgba(0, 0, 0, 1) ${100 - (fade.all ? fade.all : 0) / 2}%,
								rgba(0, 0, 0, 0) 100%
							)`
					}`,
					maskComposite: 'intersect',
				}}
			></div>
		</div>
	)
}

export default MAESContainerBackground
