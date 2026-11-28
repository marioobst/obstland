// Private game Worker: reachable only through obst.party's service binding.
export default {fetch(request,env){return env.ASSETS.fetch(request);}};
