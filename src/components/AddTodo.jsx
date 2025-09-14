const AddTodo = () => {
    return <div class="container text-center">
  <div class="row">
    <div class="col-5">
      <input type="text" class="form-control" placeholder="Enter Todo Here" aria-label="Username" aria-describedby="basic-addon1">
      </input>
    </div>
    <div class="col-4">
      <input type="date" class="form-control" placeholder="Date" aria-label="Username" aria-describedby="basic-addon1">
      </input>
    </div>
    <div class="col-3">
      <button type="button" class="btn btn-success">Add</button>
    </div>
  </div>
</div>

}
export default AddTodo;