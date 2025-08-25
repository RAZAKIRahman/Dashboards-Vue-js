<template>
    <div class="relative flex min-h-screen">
      <!--sidebar-->
      <div
        class="bg-white text-blue-700 w-64 space-y-6 px-2 py-6" v-show="showSide" >
        <a href="" class="flex items-center space-x-2 px-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-10"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"
            />
          </svg>
          <span class="text-2xl font-extrabold text-blue-700">Scapi</span>
        </a>
        <nav>
          <router-link
            to="/"
            class="group flex items-center space-x-2 py-3 px-4 hover:bg-cyan-700 rounded hover:text-cyan-300"
          >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
          <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
          <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
          </svg>
  
            <span class="text-black group-hover:text-cyan-300 font-bold"
              >Dashoard</span
            >
          </router-link>
  
          <router-link
            to="/listcar"
            class="group flex items-center space-x-2 py-3 px-4 hover:bg-cyan-700 rounded hover:text-cyan-300"
          >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
           <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25ZM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 1 1 6 0h3a.75.75 0 0 0 .75-.75V15Z" />
           <path d="M8.25 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM15.75 6.75a.75.75 0 0 0-.75.75v11.25c0 .087.015.17.042.248a3 3 0 0 1 5.958.464c.853-.175 1.522-.935 1.464-1.883a18.659 18.659 0 0 0-3.732-10.104 1.837 1.837 0 0 0-1.47-.725H15.75Z" />
           <path d="M19.5 19.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
          </svg>
            <span class="text-black group-hover:text-cyan-300 font-bold"
              >Liste des véhicules</span
            >
          </router-link>
          <a
            href="/proprietaire"
            class="group flex items-center space-x-2 py-3 px-4 hover:bg-cyan-700 rounded hover:text-cyan-300"
          >
          <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          class="size-6">
          <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
          </svg>
            <span class="text-black group-hover:text-cyan-300 font-bold"
              >Propriétaires</span
            >
          </a>
          <a
            href="/"
            class="group flex items-center space-x-2 py-3 px-4 hover:bg-cyan-700 rounded hover:text-cyan-300"
          >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
          <path fill-rule="evenodd" d="M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z" clip-rule="evenodd" />
          <path fill-rule="evenodd" d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375ZM6 12a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V12Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 15a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V15Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM6 18a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H6.75a.75.75 0 0 1-.75-.75V18Zm2.25 0a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Z" clip-rule="evenodd" />
          </svg>
  
  
            <span class="text-black group-hover:text-cyan-300 font-bold"
              >Conformité</span
            >
          </a>
        </nav>
      </div>
  
      <!--Main content-->
      <div class="flex-1 bg-gray-100 px-0.5 py-0.5">
        <!--header-->
        <div class="flex bg-white shadow px-2 py-4">
          <button  class="text-cyan-600 font-extrabold">
            <nav>
              <ul class="flex items-center justify-between space-x-72">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-8"
                  @click="ToggleSideBar"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
                <li class="hidden lg:block">
                  <div>
                    <div class="relative mt-2 rounded-md">
                      <div
                        class="pointer-events-none absolute inset-y-0 left-0 flex items-center px-3"
                      >
                        <span class="text-gray-500 sm:text-sm"
                          ><img
                            class="w-4"
                            src="https://img.icons8.com/ios/50/ababab/search--v1.png"
                            alt="search--v1"
                        /></span>
                      </div>
                      <input
                        type="text"
                        name="price"
                        id="price"
                        class="block w-80 h-10 rounded-full border-0 py-1.5 pl-9 pr-20 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        placeholder="Search"
                      />
                      <div class="absolute inset-y-0 right-3 flex items-center">
                        <select
                          id="currency"
                          name="currency"
                          class="cursor-pointer h-9 rounded-md border-0 bg-white py-0 px-2 text-gray-800 font-semibold focus focus:outline-none sm:text-sm"
                        >
                          <option>Véhicule</option>
                          <option>Propriétaire</option>
                          <option>Agent</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </li>
                <li class="relative w-screen lg:w-auto">
                  <ul
                    class="flex items-center justify-between lg:justify-center gap-5"
                  >
                    <li>
                      <div class="relative inline-block text-left">
                        <a
                          class="cursor-pointer select-none flex items-center gap-2 font-semibold"
                        >
                          <img
                            class="h-8 rounded-full object-cover bg-teal-200"
                            src="https://img.icons8.com/doodle/96/bart-simpson.png"
                            alt="bart-simpson"
                          />
                          <span class="hidden lg:block">
                            <span class="text-gray-400 font-semibold"></span>
                            Jason Doe
                          </span>
                        </a>
                      </div>
                    </li>
                  </ul>
                </li>
              </ul>
            </nav>
          </button>
        </div>
        <!--content-->
  
        <div class="text-cyan-700 font-extrabold">
          <router-view />
        </div>
        
      </div>
    </div>
  </template>
  
  <script>
  
  export default {
    data() {
      return {
        showSide: true
      }
    },
    methods: {
      //hide show sideBar
      ToggleSideBar() {
        this.showSide = !this.showSide;
      }
    }
  }
  </script>
  
  <style lang="scss"></style>