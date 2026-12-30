type INDEXSPRITE = {
	name: string,
	width: number,
	height: number,
	real_width: number,
	real_height: number
}

const INDEX_SPRITE: INDEXSPRITE[] = [
	{
		name: "traffic cone",
		width: 40,
		height: 43,
		real_width: 0.55,
		real_height: 0.65 
	},
	{
		name: "rock",
		width: 50,
		height: 65,
		real_width: 0.70,
		real_height: 0.75 
	},
	{
		name: "car",
		width: 90,
		height: 50,
		real_width: 0.85,
		real_height: 0.75 
	}
]

export default INDEX_SPRITE