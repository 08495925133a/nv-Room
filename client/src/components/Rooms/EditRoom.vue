<template>
  <div class="container">

    <h1>Edit Room</h1>

    <form @submit.prevent="editRoom">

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

      <p>
        <button type="submit" class="btn btn-primary">
          Update Room
        </button>

        <button @click="navigateTo('/rooms')" class="btn btn-secondary">
          กลับ
        </button>
      </p>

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

    async editRoom () {

      try {

        await RoomsService.put(this.room)

        this.$router.push({
          name: 'rooms'
        })

      } catch (err) {
        console.log(err)
      }

    },

    navigateTo (route) {
      this.$router.push(route)
    }

  },

  async created () {

    try {

      let roomId = this.$route.params.roomId

      this.room = (await RoomsService.show(roomId)).data

    } catch (error) {
      console.log(error)
    }

  }

}

</script>

<style scoped>
</style>