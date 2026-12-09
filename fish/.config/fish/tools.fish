# Interactive tooling: prompt, navigation, extras

# No default fish greeting
set -g fish_greeting ""

# Starship prompt
if command -q starship
    starship init fish | source
end

# zoxide (smart cd)
if command -q zoxide
    zoxide init fish --cmd z | source
end

# fzf keybindings & completion
if command -q fzf
    fzf --fish | source
    set -gx FZF_DEFAULT_OPTS --multi

    function fzf_history_plain
        if set -l selected (builtin history -z --color=never |
            command fzf --read0 --print0 --no-multi --scheme=history |
            string split0)
            commandline --replace -- "$selected"
        end
        commandline -f repaint
    end

    bind ctrl-r fzf_history_plain
    bind -M insert ctrl-r fzf_history_plain
end

# System info on shell start
if command -q pfetch
    pfetch
end
