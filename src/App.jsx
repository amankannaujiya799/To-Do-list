import AddTodo from "./components/AddTodo"
import Appname from "./components/Appname"

function App() {

  return (
    <>
    <center>
      <Appname/>
      <AddTodo/>
      <div class="row">
    <div class="col-5">
      <div class="col-5">
        <div class="col-2 text-truncate">
          Buy Milk
        </div>
        </div>

    </div>
    <div class="col-4">

    </div>
    <div class="col-3">
      <button type="button" class="btn btn-danger">Delete</button>
    </div>
  </div>
      
    </center>
      
      </>
  )
}
export default App
