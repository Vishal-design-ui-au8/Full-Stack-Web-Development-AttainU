function Hello() {
  return (
      React.createElement('div',{onClick: function (e) {
          e.target.nextElementSibling.textContent = 'Hello world'
      }}, [
          React.createElement('button', {type:'text'}, 'Hello world'),
          React.createElement('h1',null, '')
      ])
  )
}

let Hell = Hello()

ReactDOM.render(Hell, document.getElementById('root'))