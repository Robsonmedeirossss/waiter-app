export const products = [
		{
			_id: "6929967e6df15d074374f158",
			name: "Pizza Calabresa",
			description: "A clássica com cebola e orégano, massa fina.",
			imagePath: "uploads/pizza-calabresa.jpg",
			price: 45.9,
			ingredients: [
				{
					icon: "🧀",
					name: "Mussarela",
					_id: "6929967e6df15d074374f159"
				},
				{
					icon: "🥓",
					name: "Calabresa",
					_id: "6929967e6df15d074374f15a"
				},
				{
					icon: "🧅",
					name: "Cebola",
					_id: "6929967e6df15d074374f15b"
				}
			],
			category: {
				_id: "6929918a3212d0f91cef6345",
				name: "Pizzas",
				icon: "🍕"
			},
		},
		{
			_id: "6929988b6df15d074374f15d",
			name: "Coca-Cola Zero 350ml",
			description: "Refrigerante lata bem gelado.",
			imagePath: "uploads/coca-cola-zero-lata.png",
			price: 6.5,
			ingredients: [],
			category: {
				_id: "6929919f3212d0f91cef6347",
				name: "Bebidas",
				icon: "🥤"
			},
		},
		{
			_id: "692998b46df15d074374f161",
			name: "Grand Gateau",
			description: "Bolo de chocolate derretido com picolé magnum.",
			imagePath: "uploads/grand-gateau-de-chocolate.jpg",
			price: 32,
			ingredients: [
				{
					icon: "🍫",
					name: "Chocolate",
					_id: "692998b46df15d074374f162"
				},
				{
					icon: "🍓",
					name: "Morango",
					_id: "692998b46df15d074374f163"
				},
			],
			category: {
				_id: "692991a83212d0f91cef6349",
				name: "Sobremesas",
				icon: "🍰"
			},
		},
	];