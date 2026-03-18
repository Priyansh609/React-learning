import Card from './Card.jsx'
import Button from './Button.jsx'
import Student from './Student.jsx'
import UserGreeting from './UserGreeting.jsx'
function App(){
  return(
    <>
    <Card></Card>
    <Button></Button>
    <Student name="Priyansh" age={20} grade="A" isStudent={true}/>
    <Student name="Tirth" age={10} isStudent={false}/>
    <UserGreeting  isloggedIn={false} username="Priyansh" />
   </>
  )

}
export default App
