const Hello = (props) => {
    return (
        <div>
            <p>Hello {props.name}, you are {props.age} years old</p>
        </div>
    )
}

const Footer = () => {
    return (
        <div>
            gretting app created by <a href='https://github.com/mluukkai'>mluukkai</a>
        </div>
    )
}

const App = () => {
    const age = 20
    const age2 = 40
    const friends = [
        {name: 'Peter', age: 20},
        {name: 'Maya', age: 25},
    ]

    return (
        <div>
            <h1>Greetings</h1>

            <Hello name='Maya' age={age + age2}/>
            <p>{friends[0].name} {friends[0].age}</p>
            <p>{friends[1].name} {friends[1].age}</p>
            <Footer />
        </div>
    )
}
export default App