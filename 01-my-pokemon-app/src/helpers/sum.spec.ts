import { sum } from "./sum.helper.js";




describe('sum.helper.ts',()=>{
    it('should sum two numbers',()=>{
        //Arrange
        const num1 = 5;
        const num2 = 10;
    
        //Act
        const resultado = sum(num1,num2)
        
        //Assert
        expect(resultado).toBe(num1 + num2)
    })
})
