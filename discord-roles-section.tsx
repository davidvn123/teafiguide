import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function DiscordRolesSection() {
  const roles = [
    {
      name: "Tea-OG",
      icon: "/images/tea-og-icon.png",
      description: "Entry role for anyone who makes the first public contribution. The first step into the ecosystem.",
      gradient: "from-pink-500/40 to-purple-600/40",
      border: "border-pink-500/50",
    },
    {
      name: "Tea Fan",
      icon: "/images/tea-fan-icon.png",
      description: "Active contributor in content creation, community support and feedback activities.",
      gradient: "from-purple-500/40 to-pink-600/40",
      border: "border-purple-500/50",
    },
    {
      name: "Tea Enjoyer",
      icon: "/images/tea-chad-icon.png",
      description: "Deeper involvement in events, organizational activities and community building.",
      gradient: "from-pink-600/40 to-purple-500/40",
      border: "border-pink-600/50",
    },
    {
      name: "Tea Chad",
      icon: "/images/ambassador-icon.png",
      description: "Community leaders who shape culture, attract members and guide product direction.",
      gradient: "from-purple-600/40 to-pink-500/40",
      border: "border-purple-600/50",
    },
  ]

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-900/80 backdrop-blur-sm rounded-2xl px-8 py-4 border border-pink-500/30">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-0">
              How Deep Can You <span className="text-pink-400">Go?</span>
            </h2>
          </div>
        </div>

        {/* Role Progression */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {roles.map((role, index) => (
            <div key={role.name} className="flex items-center">
              <div
                className={`
                relative p-6 rounded-2xl backdrop-blur-sm border ${role.border}
                bg-gradient-to-br ${role.gradient}
                hover:scale-105 transition-all duration-300
                shadow-lg hover:shadow-xl
                bg-gray-900/60
              `}
                style={{ backgroundColor: "rgba(17, 24, 39, 0.8)" }}
              >
                <div className="flex justify-center mb-4">
                  <Image
                    src={role.icon || "/placeholder.svg"}
                    alt={`${role.name} icon`}
                    width={64}
                    height={64}
                    className="w-16 h-16"
                  />
                </div>

                {/* Role Name */}
                <h3
                  className="text-xl font-bold text-white text-center mb-3"
                  style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
                >
                  {role.name}
                </h3>

                {/* Description */}
                <p
                  className="text-gray-100 text-sm text-center leading-relaxed"
                  style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
                >
                  {role.description}
                </p>
              </div>

              {/* Arrow (except for last item) */}
              {index < roles.length - 1 && (
                <div className="hidden lg:flex items-center justify-center mx-4">
                  <ArrowRight className="text-pink-400 w-6 h-6" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Ambassador Card */}
        <div className="flex justify-center">
          <div className="relative max-w-2xl w-full">
            <div
              className="
              p-8 rounded-2xl backdrop-blur-sm 
              bg-gradient-to-br from-pink-600/40 to-purple-700/40
              border-2 border-pink-500/60
              hover:scale-105 transition-all duration-300
              shadow-xl hover:shadow-2xl
            "
              style={{ backgroundColor: "rgba(17, 24, 39, 0.8)" }}
            >
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Image
                    src="/images/tea-enjoyer-icon.png"
                    alt="Ambassador icon"
                    width={64}
                    height={64}
                    className="w-16 h-16"
                  />
                </div>
              </div>

              {/* Ambassador Title */}
              <h3
                className="text-2xl font-bold text-white text-center mb-4"
                style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
              >
                Ambassador
              </h3>

              {/* Ambassador Description */}
              <p
                className="text-gray-100 text-center leading-relaxed"
                style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}
              >
                KOLs, public partners, and external network builders. Highly visible extension of Tea-Fi's external
                communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
