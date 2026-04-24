const cards = [
  { animation: 'animate-fade-in',label: 'Fade In', bg: 'bg-blue-100' },
  {animation: 'animate-fade-out', label:'Fade Out ', bg:'bg-red-100' },
  {animation:'animate-fade-in-down', label:'Fade In Down', bg:'bg-green-100' },
  {animation:'animate-fade-in-up', label:'Fade In Up', bg:'bg-yellow-100' },
  {animation:'animate-fade-in-left', label:'Fade In Left', bg:'bg-purple-100' },
  {animation:'animate-fade-in-right', label:'Fade In Right', bg:'bg-pink-100' },
  {animation:'animate-fade-in-top-left', label:'Fade In Top Left', bg:'bg-indigo-100' },
  {animation:'animate-fade-in-top-right', label:'Fade In Top Right', bg:'bg-teal-100' },
  {animation:'animate-fade-in-bottom-left', label:'Fade In Bottom Left', bg:'bg-gray-100' },   
  {animation:'animate-fade-in-bottom-right', label:'Fade In Bottom Right', bg:'bg-orange-100' },
  {animation:'animate-fade-in-bounce', label:'Fade In Bounce', bg:'bg-cyan-100' },
  {animation:'animate-fade-in-bounce-right', label:'Fade In Bounce Right', bg:'bg-lime-100'},
  {animation:'animate-fade-in-bounce-left',label:'Fade In Bounce Left', bg:'bg-amber-100'},
  {animation:'animate-fade-in-bounce-up',label:'Fade In Bounce Up', bg:'bg-violet-100'},
  {animation:'animate-fade-in-bounce-down',label:'Fade In Bounce Down', bg:'bg-rose-100'},
  {animation:'animate-fade-out-down', label:'Fade Out Down', bg:'bg-slate-100'},
  {animation:'animate-fade-out-up', label:'Fade Out Up', bg:'bg-zinc-100'},
  {animation:'animate-fade-out-left', label:'Fade Out Left', bg:'bg-stone-100'},
  {animation:'animate-fade-out-right', label:'Fade Out Right', bg:'bg-neutral-100'},
  {animation:'animate-fade-out-top-left', label:'Fade Out Top Left', bg:'bg-gray-100'},
  {animation:'animate-fade-out-top-right', label:'Fade Out Top Right', bg:'bg-gray-300'},
  {animation:'animate-slide-up', label:'Slide Up' , bg:'bg-amber-100'},
  {animation: 'animate-slide-down', label:'Slide Down' , bg:'bg-cyan-100'},
  {animation: 'animate-slide-left', label: 'Slide Left', bg:'bg-violet-100'},
  {animation: 'animate-slide-right', label: 'Slide Right', bg:'bg-rose-100'},
  {animation: 'animate-slide-out-left', label: 'Slide Out Left', bg:'bg-indigo-100'},
  {animation: 'animate-slide-out-right', label: 'Slide Out Right', bg:'bg-orange-100'},
  {animation: 'animate-slide-out-down', label: 'Slide Out Down', bg:'bg-slate-100'},
  {animation:'animate-slide-out-up', label: 'Slide Out Up', bg:'bg-neutral-100'},
  {animation:'animate-slide-in-right', label:'Slide In Right', bg:'bg-yellow-100'},
  {animation:'animate-slide-in-left', label:'Slide In Left', bg:'bg-purple-100'},
  {animation:'animate-slide-in-up', label: 'Slide In Up', bg:'bg-blue-100'},
  {animation:'animate-slide-in-down', label: 'Slide In Down', bg:'bg-red-100'},
  {animation:'animate-zoom-in', label: 'Zoom In ', bg:'bg-cyan-100'},
  {animation:'animate-zoom-in-up', label:'Zoom In Up', bg:'bg-rose-100'},
  {animation:'animate-zoom-in-down', label:'Zoom In Down', bg:'bg-violet-100'},
  {animation:'animate-zoom-in-right', label:'Zoom In Right', bg:'bg-indigo-100'},
  {animation:'animate-zoom-in-left', label:'Zoom In Left', bg:'bg-orange-100'},
  {animation:'animate-zoom-in-top-left', label:'Zoom In Top Left', bg:'bg-neutral-100'},
  {animation:'animate-zoom-in-top-right', label:'Zoom In Top Right', bg:'bg-blue-100'},
  {animation: 'animate-zoom-in-bottom-left', label:'Zoom In Bottom Left',bg:'bg-purple-100'},
  {animation:'animate-zoom-in-bottom-right',label:'Zoom In Bottom Right', bg:'bg-yellow-100'},
  {animation:'animate-flip', label:'Flip', bg:'bg-red-100'},
  {animation:'animate-flip-up', label:'Flip Up', bg:'bg-indigo-100'},
  {animation:'animate-flip-down',label:'Flip Down', bg:'bg-violet-100'},
  {animation:'animate-flip-left', label:'Flip Left', bg:'bg-rose-100'},
  {animation:'animate-flip-right', label:'Flip Right', bg:'bg-neutral-100'},
  {animation:'animate-flip-top-left', label:'Flip Top Left', bg:'bg-orange-100'},
  {animation:'animate-flip-top-right',label:'Flip To Right', bg:'bg-cyan-100'},
  {animation:'animate-flip-bottom-right',label:'Flip Bottom Right', bg:'bg-purple-100'},
  {animation:'animate-flip-bottom-left',label:'Flip Bottom Left', bg:'bg-blue-100'},
  {animation:'animate-browse-in', label:'Browse In',bg:'bg-yellow-100'},
  {animation:'animate-browse-out',label:'Browse Out', bg:'bg-indigo-100'},
  {animation:'animate-browse-out-left',label:'Browse Out Left',bg:'bg:indigo-100'},
  {animation:'animate-browse-out-right',label:'Browse Out Right', bg:'bg-violet-100'}
]

export default function AnimationCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.animation}
          className={`${card.animation} ${card.bg} rounded-xl p-6 shadow-md`}
        >
          <h3 className="font-semibold text-lg text-gray-800">{card.label}</h3>
          <p className="text-gray-500 text-sm mt-1 font-mono">{card.animation}</p>
        </div>
      ))}
    </div>
  )
}