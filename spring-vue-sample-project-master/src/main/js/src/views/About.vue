<template>
  <div> 
    <h1>About</h1>
    <p>{{msg}}</p>
    <p>{{name}}</p>
    <p>{{age}}</p>
  </div>
</template>

<script>
export default {
  data () {
    return {
        msg: 'About',
        name: 'Abouthai',
        age: 30
    }
  }
}
</script>