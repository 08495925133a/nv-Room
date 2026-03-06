<template>
  <div>

    <h1>Show Room</h1>

    <p>id: {{ room.id }}</p>
    <p>roomNumber: {{ room.roomNumber }}</p>
    <p>type: {{ room.type }}</p>
    <p>price: {{ room.price }}</p>
    <p>status: {{ room.status }}</p>
    <p>description: {{ room.description }}</p>

    <p>
      <button @click="navigateTo('/room/edit/' + room.id)">
        แก้ไข room
      </button>

      <button @click="navigateTo('/rooms')">
        กลับ
      </button>
    </p>

  </div>
</template>

<script>

import RoomsService from '../../services/RoomsService'

export default {

  data () {

    return {
      room: {}
    }

  },

  async created () {

    try {

      let roomId = this.$route.params.roomId

      this.room = (await RoomsService.show(roomId)).data

    } catch (error) {

      console.log(error)

    }

  },

  methods: {

    navigateTo (route) {

      this.$router.push(route)

    }

  }

}

</script>

<style scoped>
</style>