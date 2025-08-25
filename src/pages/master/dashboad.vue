<template>
  <div>
    <content
      class="flex-1 items-center justify-center px-10 mt-16 ml-0 md:ml-64 md:px-6 py-10 transition-all duration-300 min-h-screen overflow-auto"
      id="content"
    >
      <div class="relative">
        <div
          class="flex items-center justify-between gap-3 px-4 w-full font-semibold"
        >
          <div class="flex flex-col gap-2">
            <span class="text-2xl">Bonjour Jason </span>
            <span class="text-slate-500 font-normal">Dashborad</span>
          </div>
          <div>
            <button>Statistique actuelle</button>
          </div>
        </div>

        <div
          class="flex flex-col md:flex-row items-center justify-between gap-3 px-6 font-semibold mt-8"
        >
          <div
            class="p-5 h-24 flex items-center justify-between w-full shadow bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Propriétaires</span>
            </div>
            <div>
              <span><i class="fa-solid fa-user-plus text-blue-700"></i></span>
            </div>
          </div>

          <div
            class="p-5 h-24 flex items-center justify-between w-full shadow bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Véhicules</span>
            </div>
            <div>
              <span><i class="fa-solid fa-car text-blue-700"></i></span>
            </div>
          </div>

          <div
            class="p-5 h-24 flex items-center justify-between w-full shadow bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Accidents</span>
            </div>
            <div>
              <span> <i class="fa-solid fa-car-burst text-blue-700"></i></span>
            </div>
          </div>
        </div>

        <div
          class="flex flex-col md:flex-row items-center justify-between gap-3 px-6 font-semibold mt-8"
        >
          <div
            class="p-5 h-[360px] flex items-center justify-between w-full md:w-[275px] shadow bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Propriétaires</span>
            </div>
            <div>
              <span><i class="fa-solid fa-user-plus text-blue-700"></i></span>
            </div>
          </div>

          <div
            class="p-5 h-[360px] flex items-center justify-between shadow w-full md:w-[275px] bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Propriétaires</span>
            </div>
            <div>
              <span><i class="fa-solid fa-user-plus text-blue-700"></i></span>
            </div>
          </div>

          <div
            class="p-5 h-[360px] flex items-center justify-between shadow w-full md:w-[275px] bg-white text-slate-400 rounded-md border border-dotted border-blue-700"
          >
            <div class="flex flex-col">
              <span class="text-2xl text-black font-semibold">05</span>
              <span class="mt-2">Propriétaires</span>
            </div>
            <div>
              <span><i class="fa-solid fa-user-plus text-blue-700"></i></span>
            </div>
          </div>
        </div>
      </div>
    </content>
  </div>
</template>

<script lang="ts" setup></script>

<style></style>
