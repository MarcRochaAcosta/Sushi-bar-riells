// Fotos del local, servidas desde la página de pedidos (Palmnet). Los platos sin foto muestran un dibujo.
const PHOTOS = {};
const addPhotos = (cat, list) => list.trim().split("\n").forEach(l => {
  const i = l.lastIndexOf(" ");
  PHOTOS[cat + ":" + l.slice(0, i)] = l.slice(i + 1);
});
addPhotos("aperitivo", `
1 e9aa2832-2d41-45af-a376-b7e61bd514e1
2 75ee4cc5-1c75-4db4-a2a0-ca3e809cfcb3
3 e055d530-e9d8-4d21-975d-e401577f789a
4 e34e357b-a691-4a06-9601-51328b1acaf7
5 dcdc035c-89df-42f5-b18a-c562a0084295
6 089e6d3f-dbbd-49f6-8476-1064980d0444
7 13c20c33-aa76-46e4-8dc9-a4b17f4b4b5d
9 13c20c33-aa76-46e4-8dc9-a4b17f4b4b5d
10 d6d6f6cf-3f78-416b-b3bf-78ebb53c3229`);
addPhotos("nuevos", `
Pastel de arroz salteado 936c4c39-bb3e-4d06-9b89-74a775668ce8
Udon con ternera fac7d2ce-3864-40ff-b704-0fb1e24e791d
Udon con pollo a722108a-6269-473b-90f3-f257c2d4f29c
Udon con gambas a722108a-6269-473b-90f3-f257c2d4f29c
Wantán frito 5bca3837-1427-4ec4-9cee-d9041b9d9181
Sopa wantán 59f3bff6-9b9d-4384-9510-97618b128ef4
Tortilla de patatas 52fe38f7-3790-42a4-8a59-cedd2c3e70b3`);
addPhotos("frito", `
11 62ca395e-a177-489e-985c-9b09f2c3bba7
12 e9839863-ae6a-4554-b386-ae000ce999ad
13 fd9908e0-5d3d-4798-a63c-56dbfc31ae59
14 0d1a97fa-f452-423f-8068-41f801506cef
15 ef521212-a3d9-401f-ae73-7ccab7bb4ea1
16 8a930ea6-ce0c-4dd0-93b6-96e3450e425b
17 99f3c090-9eed-48fb-8e69-f74a173acff6
18 afc6d532-307f-4106-9ab3-76f629c43e19
19 68908187-14d7-4309-9001-fa82bd02adb0
20 bb27046c-cd63-40e4-9830-c3a712fba135
F21 e0dcce69-e57f-4ee2-85a2-d55dffc97eb4`);
addPhotos("sashimi", `
21 fefaf848-9b09-412e-a51f-dbf0833e97ef
22 86266f46-393e-4871-b86a-661a2e702487
23 63840ab3-e5ef-4ca4-856e-8adb17d8c9f2
25 78c6ce59-1b47-4b47-becb-57d90ecfa83f
26 78ec200e-70df-43b5-89c1-c3382c39b4cd
27 f36acfd8-5b1b-4456-941f-07e81416be94
28 19ad4447-7d09-4738-8057-8de29b7e6785`);
addPhotos("tartar", `
31 7680711d-eaa3-4fe0-855b-03b1c429a129
32 7680711d-eaa3-4fe0-855b-03b1c429a129
34 64a1991c-678f-4ec8-8040-57ad1c218482
35 a4135054-d445-4961-883f-492e38d61587`);
addPhotos("nigiri", `
71 18c94e12-21dd-4d2f-ad30-1b7eae9df276
72 9a3033b4-522e-477d-8275-c464ab547548
73 a37f86d6-7eb4-4713-9f5d-6a7cf399c3bf
74 d917423e-d308-4879-a3a1-28fcc5022972
75 c3c44c96-8fa5-41d0-8be0-ad91d3d11643
76 beffda15-899e-49d6-a1ea-54099fe540f0
77 a05a7a23-2fac-406b-844d-3fbbb21befaf
79 f2b89348-8041-4def-ab2b-29164c39fb8f`);
addPhotos("maki", `
81 4a2e437c-13ff-4dee-80a4-4fe4541a3d5e
82 67a3e500-bcd0-45e1-8ebb-c50f3fc6e418
83 b3dff3d8-a5c8-435c-9d86-40410b1933fa
85 2110ed8e-9b27-4459-8dbb-bfdce66a38af
87 3ef65bbf-c543-4c5f-ab1f-0d25951e836e
88 32377ba0-6aee-4937-ad19-3d3a09136eeb`);
addPhotos("futomaki", `
91 ca6bfca7-5b46-472d-b8cb-66df4a864309
93 e61d06c3-85d2-41f0-a847-f23ed8e2ca92
94 a22a80a7-2df3-490a-843e-86f11827edcb
95 af391a55-176b-4e07-8b0d-5a77799cb3af`);
addPhotos("temaki", `
101 c187b582-a398-488c-8c0e-12508cd6abee
103 4eab0891-beaa-4cf7-9567-9dd5a71ef2b8
104 f94e6d7e-1f19-49f3-a7dd-774db7a3990c
107 b22b1380-213f-4106-ba10-d8e8a8c77de0
109 f675eadf-77af-4adf-bd35-80230f15a0c4`);
addPhotos("uramaki", `
111 76f6c7b8-9705-49b6-b780-5f43764419df
112 8e1de86f-09ac-4f24-af92-a1414f8132aa
113 f7a624dc-43f4-4f92-ba1f-20ac3537b06c
114 c2f22960-b093-4ead-8c06-79578d234d7b
115 a37ebdfd-6fe2-4d64-8143-88667f16b7b2
116 4e551d57-427e-430e-a4f6-eaeb3df4c190
117 e78af5ef-9d43-4269-9857-bdd1bf5dcd28
118 dfd82b1f-c594-434f-a1aa-aa19274180b7
120 16e32f40-272d-4f3e-b521-3099e3219c10`);
addPhotos("rolls", `
130 e509cc46-54cd-4220-b964-f14a8d4dd4d9
131 5d0ce24a-83f5-4ad4-9965-71e1982eb1c0
132 a402fbe8-64ff-43e0-868d-53966010979e
134 8ef6c2b8-4281-4ae8-9380-96caf7e828d7
135 95ff1e8e-8a99-4bcf-9fd2-341837b998c0
136 ac41c28d-8d98-4485-af8f-f5f45296b3ff
137 27b66760-dbcb-4f5e-9f91-a5f6b866fd06
138 4b7fd8ac-327a-4d18-b22e-15c990cd81e5`);
addPhotos("barcos", `
150 ffaf5c8d-8a4f-4b43-bcb7-c5ef97e531cc
151 bcead18a-8544-47c2-88fd-b00fae44097e
152 c298e656-e755-452c-a5e1-b33f386a86cd
153 42471448-a501-4830-9944-c34c8059127c
154 ba002e1a-5422-4a5d-9e03-97fd7450f439
155 69158c6a-f86a-4891-bbc9-a49c7b1e8dcf`);
addPhotos("arroz", `
41 3a9142ff-bf60-4c79-9d87-eb659f815bde
42 14812a04-0b53-45ae-ae86-1817d9c0b1ff
43 e9c13ef7-ef62-4f71-90c8-2e6379e28263
44 dfbe3b33-566e-46fa-90de-5a573fe80ae1
45 c97b3784-6a78-4e56-9a6b-d01086ccc868
46 50227329-e396-4880-845d-cd72b57b619e
47 dd806b9f-760a-465c-8313-aa6798df3836
49 5a7ccd0c-acf1-4bc6-b228-936a7519328b
403 8917e2e6-a1a3-46f1-8200-ec85c3239832
402 e5a6b11c-a32f-4a04-93d3-963d993ad312`);
addPhotos("salteado", `
51 08082512-5816-4e46-b7e1-1ddb2faa1ac2
52 1521c766-120d-4c27-9d98-ec2ec55f57f9
53 6f7f4970-50f6-47b3-af90-ff0b5cc0890a
54 2ef4c72a-bf95-4450-9af7-248892db1f81
55 e5536b8b-7e84-4668-8dbd-808ee6032281
56 4b146c85-82ea-4d8f-aa5e-efe885978d53
57 1a620cd2-2483-4420-8ce0-494c984c7759
58 81eee67f-0bee-4a17-9c71-80f3f1271043
59 e405bdb7-59b8-4077-b449-65d5738bf728
60 c4331383-8b61-408c-a3c4-37e2557f1e45`);
addPhotos("plancha", `
61 dcc51160-e318-4b59-951b-4da4e9f23c81
67 68ba2d30-300d-4522-bb94-871855f5b445
68 1b9f0594-dfe3-440a-9164-c9140f5e735c`);
addPhotos("tapas", `
Jamón ibérico 51fcc95f-bb57-41d8-8b8b-99d2c862a65a
Pan con tomate 041ffb09-ea53-4803-be5f-1de3e264258d
Marisco rebozado ed1cc36f-103f-419a-a0bf-ad5db3b37eff
Pimientos de Padrón 2fa59e47-1c13-4668-ab51-7062ff86f326
Queso manchego 5f763e40-1c0b-4e44-96f7-2656f2c5e5ff
Berberechos, patatas y olivas a2bf497d-9ba7-4d9f-88a9-f34ec3fe0f0e
Olivas 948ed170-7438-4b52-9f0c-34c06a615995
Rejos 71e9a6e6-1c07-4959-af4b-a3655e2b8e96
Bocadillo de jamón ibérico 6f12df0c-3cbd-4508-b47e-1e77835ce455
Patatas fritas ab401d51-9f02-411e-979e-9852868b27f9`);
addPhotos("postres", `
Rollito carrot cake e26936a4-0e8e-4f7e-9715-2ad33bb20ffe
Rollito 3 chocolates e004b998-e949-49c7-b8e5-0be4a324a9a6
Coulant de chocolate 93fe36a8-981c-4274-bf07-9b3ba1cef6f1
Óvalo Ferrero e0694c31-3286-4b12-b63a-b475c8c5845f
Mini profiteroles c3cc5498-421a-4917-8fe3-ab393520f4d0
Corazón de fresa 2a65d30e-8103-4785-af29-4411957778e5`);
addPhotos("bebidas", `
Agua f9bb819b-8d35-4dda-ae3a-25642ad908d3
Agua con gas bbe311c2-aaa0-4cf6-bec0-08e5144658f5
Coca-Cola 2bc73618-07b4-4f11-a9db-a17d7e3bf134
Coca-Cola Zero 50c0780f-e7cd-4dda-baed-af64707db0ae
Fanta naranja 87355e11-ab7c-4abf-b6b6-1f25006e3093
Aquarius 6eead04a-24f8-4b5f-827f-121cbdad5736
Sprite ef464fa6-d595-44a7-be55-c5c7ce5384b3
Vichy Catalán 8eda1854-4c37-477b-b1cd-f9a312f69e89
Fanta limón 5a62f993-1f5a-4b1c-a00e-74f7cfd3e2ad
Aquarius naranja 792f1eaa-7249-4bb2-b1cc-ed34bb455bef
Zumo de melocotón dbb7c770-e057-4625-8085-e5e1c14d6c9d
Zumo de piña 7f55045d-9df7-4718-9cdc-70ce37d34d18
Zumo de naranja da4998b3-df46-47fa-a41b-68eebf64bdf1
Bitter Kas 607e4206-738a-46b8-ba05-d615d9086847
Cacaolat d09753d0-1394-4450-9aca-c09d98e50e3a
Trina naranja 756cb22a-5cde-44e7-b6e6-01ae6c946c09
Red Bull 4fe65bbd-4275-475c-bc19-101ac6aa07ee
Tónica 09236905-33eb-412d-9899-b86543d097eb
Fuze Tea maracuyá ba66535d-1127-4d0a-bee6-22dbd919a166
Fuze Tea limón 50dda76b-2b36-4b75-96a3-23ea151f776e
Té chino con limón f88b519b-2d7a-4351-8e17-b5b68a3c21db
Nestea limón 7c681822-ac6c-4f6a-b847-bd7fcd3504b7
Tónica de naranja 4bc5e620-4f68-42e3-89f2-4a0b07939752
Zumo natural 516510bf-00bd-48f3-a38a-5f5c5a0f50d5
Té chino 5e712064-ef77-4a9b-913f-c846d00cd7c5`);
addPhotos("cervezas", `
Estrella 67dcc012-b37a-48d1-9bb0-a25a12940349
Caña 66099365-53f6-4d36-9157-9b8db9676dca
Free Damm limón 0,0 35ff22ce-98a1-408f-9bd3-b286e4e45d66
Voll-Damm a309be04-a000-44c2-9875-7074a40f2f04
San Miguel f7132eb6-860a-43d7-a8d5-85e54f55a610
Heineken c5e2ceb3-0961-4294-9768-abb67d9e656a
Estrella Galicia 08c2ccc1-c6d8-49e5-8475-5857ea4f1820
Caña pequeña e596eb7f-3170-4f4d-b1a9-8efaa5442bbf
Quinto 9957f7df-95f8-4017-a32d-c81d817dc984
Asahi 08a8be83-6125-4e6d-b5b7-bc5617c30fdb
Tinto de verano 25b8d7d8-385b-4b7f-bd1a-a73725f448e9
Cerveza sin alcohol a838bc1d-671a-42f4-924c-af7d68be1882
Tostada 0,0 ad72a129-7ad7-43b3-ac66-c094ba0961ad
Alhambra 1925 57733351-fcf1-45f5-9ee0-1f0d4182af0d
Sangría de vino 27c0a787-3624-405d-8563-a68d87459122
Corona 5d954541-3012-4a16-8ce5-d90c762897f7
Vermut c6868721-a812-463b-9e7d-24aa6911322f
Turia quinto c1c7a646-a2fe-4e95-a0d9-f4c55c133b31`);
addPhotos("vinos", `
Cava Codorníu cc695913-c666-4cdc-bd52-b4dedde52688
Cava Conde de Caralt 2d2f8aef-0a88-4bbb-9b25-98c078e34dce
Cortijano Rioja 34e1c417-bac1-49f1-a9c8-aaf0bd105731
Coto blanco 78c57fd5-5bee-49f5-979d-3118a2619c53
Coto Rioja tinto bfb699c6-1723-4415-845f-c42ea5888fd4
Cune tinto 3ad4a1ef-844d-4222-bc97-c4b42c064028
Faustino I bcad2467-3073-4b4a-979d-bfa9695b76df
Faustino VII 28aaa36e-2846-4f93-acfd-b5786719cc97
Marqués de Cáceres a7b8069a-1293-4c08-aa7b-da821c96c5ce
Pago de los Capellanes a2f1fe19-c17f-4e82-a02b-d475c77312a7
Casera c8283167-d5ba-40b7-96fe-295ce44bc5b7
El Coto rosado 1bd99140-087d-4597-9de5-0a0b766e5f93
Mateus aa62b7f0-a68f-476d-8cbc-2dfa4b9508c3`);
addPhotos("cafes", `
Chupito de whisky 14620fc0-164a-4abd-a28b-3744e5a61b20
Manzanilla 7eecfa17-8884-447f-bd22-051f32586b85`);
addPhotos("copas", `
Anís del Mono dulce 5174d637-c823-4a7a-ae6c-a4a59014e1ae
Anís del Mono seco 5e05c215-3c17-42c3-add2-2ae8d072537d
Aperol 145fe70a-c910-4ed0-84b6-16d4bec92d58
Soberano de8e93ca-37be-4606-95f1-8b0713a67993
Veterano c1616023-19da-45a0-a10b-34d3687c0aa2
103 Osborne f4250541-27f1-47a3-aa5b-e1931fd90ddc
Brandy Torres 5 9c131f2c-560f-43ed-9604-335e972aafa1
Brandy Torres 10 eefcdd30-c862-48ce-8c1c-748a35d6d9d0
Beefeater d54b2284-bef9-4092-9ec4-f209ca6f5f4f
Licor 43 a6351449-75d8-4f88-aba1-ebf2ee243d7f
Dewar's White Label 8879a59c-c3b2-454a-83a3-0f142ffb481f
Vodka f5ea8b35-1bdf-4fe0-a8ff-3502d1a4e199
Bacardí 28f33dce-ce8c-4a92-b4bd-7a9b42e5baa5
Grey Goose 21fc4765-9ed3-47fc-83ba-868b315ed4a5
Chivas 304e364b-5d58-4dd8-b1c7-41ceb4b82963
Ron Pujol dorado 3deb78c4-6b20-47fe-a09e-8068b82271a8
Cutty Sark b5441649-a48e-4427-a7dd-e6fa9da25cba
Ron Negrita ee21f781-9fd2-49d9-9114-4baf5732a23e
Jack Daniel's 37a5b32b-9f5a-48ad-9c7e-22568545309d
J&B 73162f79-0c15-4d08-a0b0-aa68e76ca328
Puerto de Indias 2eb24165-1ffc-42a7-895e-91356c3f0602
Martini Rosso 6c3b773d-c955-45a8-adcd-2613fc7857e4
Martini Bianco 0cef2394-2734-4ebb-8c69-ed2837a56c19
Ruavieja de hierbas 7490c458-50fd-4f75-ae92-3cc266c5bbb2
Ballantine's 3391ee8d-82bf-4bf7-a27a-6e291a58cefa
Brandy mango 09cce3f3-8e22-4e42-b504-0b1f94e07e5b
Brugal Añejo d3af4887-fbc1-4dc9-aa6c-5e24c0834e77
Limoncello d1057391-2a81-4232-a1c2-4002dacbdc0a
Cardhu 816b9786-f946-4d0e-ba75-53ca019b5869
Jägermeister 99ed1bc1-d9f0-4c0b-8ff3-4fe3479ab595
Tanqueray 0891eb98-233b-4ce3-a07f-1312763838d8
Cointreau 37928aca-05c8-4ffd-bb11-22cfa77783b6
Gin Mare 49459c11-e42c-456d-aced-2e525a06e844
Baileys 1daad955-c007-4a4d-b268-f837a8700029
Barceló a6082803-54ea-4739-8421-9f968cb3eaf2
Malibú 84edf678-9de5-47f0-99ac-ca51b8fe4bb2
Moscatel 8bae6bf3-d613-4a52-b058-ec0f2309a9c5
Copa pequeña c178eb51-4ab2-4ae3-848f-013a5e67519f
Cubata f2b039cb-0aba-491d-8773-ea82424a4066
Rancio 2c844d81-f3d9-470f-a464-2df3354a71e4
Red Label 00e75091-be5f-41e2-8b5b-c23bb85c23c2
Ratafía d47d0c63-5519-4c88-8258-10ab2ec751f6
Larios 29b16de5-6eb0-4a13-97a4-2816ca59a67a`);
