Synchronous is a blocking architecture so the execution of each opeation is dependent on the completition of the one before it 

function sum()
{
    console.log("2");
}
function example()
{
    console.log("1");
    sum();
    console.log("3");
}
example();

Asynchronous is a non-blocking architecture , so the execution of one task isn't dependent in another .
Tasks can run simultaneously.

function sum()
{

}
