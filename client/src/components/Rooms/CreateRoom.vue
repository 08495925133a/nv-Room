<template>
  <div class="container">

    <h1>Create Room</h1>

    <form @submit.prevent="createRoom">

      <div class="mb-3">
        <label>Room Number</label>
        <input type="text" v-model="room.roomNumber" class="form-control">
      </div>

      <div class="mb-3">
        <label>Type</label>
        <input type="text" v-model="room.type" class="form-control">
      </div>

      <div class="mb-3">
        <label>Price</label>
        <input type="text" v-model="room.price" class="form-control">
      </div>

      <div class="mb-3">
        <label>Status</label>
        <input type="text" v-model="room.status" class="form-control">
      </div>

      <div class="mb-3">
        <label>Description</label>
        <input type="text" v-model="room.description" class="form-control">
      </div>

      <button type="submit" class="btn btn-primary">
        Create Room
      </button>

    </form>

  </div>
</template>

<script>

import RoomsService from '../../services/RoomsService'

export default {

  data () {

    return {

      room: {
        roomNumber: '',
        type: '',
        price: '',
        status: '',
        description: ''
      }

    }

  },

  methods: {

    async createRoom () {

      try {

        await RoomsService.post(this.room)

        this.$router.push({
          name: 'rooms'
        })

      } catch (err) {
        console.log(err)
      }

    }

  }

}

</script>

<style scoped>
</style>