import {test} from '../fixtures/Create.fixture'

test.describe('Test Create Monsters screen', async ()=>{
    test('Create a monster - HP',
        {tag: ['@TC1', '@CreateMonstersScreen', "@Regresssion"]}, 
        async function ({createPage}){
            await createPage.createMonster()
        }
    ),
    test('Set a monster as Favorite - HP',
        {tag: ['@TC2', '@CreateMonstersScreen', "@Regresssion"]}, 
        async function ({createPage}){
            await createPage.createMonster()
            await createPage.setFavoriteMonster()
        }
    ),
    test('Delete a monster - SP',
        {tag: ['@TC3', '@CreateMonstersScreen', "@Regresssion"]}, 
        async function ({createPage}){
            await createPage.createMonster()
            await createPage.deleteMonster()
        }
    )
})