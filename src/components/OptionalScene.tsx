'use client'

import { Component, ReactNode } from 'react'

// Skips its children if they fail to load, so a blocked or offline
// 3D asset does not take down the whole page.
export default class OptionalScene extends Component<{ children: ReactNode }, { failed: boolean }> {
    state = { failed: false }

    static getDerivedStateFromError() {
        return { failed: true }
    }

    render() {
        return this.state.failed ? null : this.props.children
    }
}
