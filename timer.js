


async function Execute(){
    const result1 = fun1()
    const result2 = await fun2(result1)
    const result3 = await fun3(result2)
    console.log(result3);
}
