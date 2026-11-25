import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Image from 'react-bootstrap/Image'
import Alert from 'react-bootstrap/Alert'
import Spinner from 'react-bootstrap/Spinner'

import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router'

type Item = {
    ProductID: number
    ProductCode: string
    Name: string
    Brand: string
    Image: string
}

type ApiResponse<T> = {
    success: boolean
    error: string | null
    data: T
}

const API_BASE_URL = import.meta.env.VITE_API_URL

export function SearchResult() {
    const { query } = useParams()
    const [results, setResults] = useState<Item[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const trimmedQuery = (query ?? '').trim()
        document.title = trimmedQuery
            ? `Search results for ${trimmedQuery} - Verdictly`
            : 'Search - Verdictly'

        const controller = new AbortController()

        async function loadResults() {
            if (!trimmedQuery) {
                setResults([])
                setError('Please enter a search query.')
                setLoading(false)
                return
            }

            setLoading(true)
            setError(null)

            try {
                const encodedQuery = encodeURIComponent(trimmedQuery)
                const response = await fetch(
                    `${API_BASE_URL}/api/search?query=${encodedQuery}`,
                    { signal: controller.signal }
                )

                const payload: ApiResponse<Item[]> = await response.json()

                if (!response.ok || !payload.success) {
                    throw new Error(payload.error || `HTTP error: ${response.status}`)
                }

                setResults(Array.isArray(payload.data) ? payload.data : [])
            } catch (err) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return
                }
                setError(err instanceof Error ? err.message : 'Failed to load search results.')
                setResults([])
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadResults()

        return () => controller.abort()
    }, [query])

    return (
        <Container className="mt-4">
            <h2 className="mb-3">
                {query ? `Search results for "${query}"` : 'Search results'}
            </h2>

            {loading && (
                <div className="d-flex align-items-center gap-2 py-3">
                    <Spinner animation="border" size="sm" role="status" />
                    <span>Searching products...</span>
                </div>
            )}

            {!loading && error && (
                <Alert variant="danger" role="alert">
                    {error}
                </Alert>
            )}

            {!loading && !error && results.length === 0 && (
                <Alert variant="info">
                    No matching products found.
                </Alert>
            )}

            {!loading && !error && results.length > 0 && (
                results.map((item) => (
                    <Row key={item.ProductID} className="align-items-center border-bottom py-3">
                        <Col md={4}>
                            <Image
                                src={`/images/${item.Image}`}
                                alt={item.Name}
                                className="mw-100 object-fit-cover"
                            />
                        </Col>
                        <Col md={6}>
                            <h3>{item.Name}</h3>
                            <p className="mb-0 text-muted">{item.Brand}</p>
                        </Col>
                        <Col md={2} className="mt-2 mt-md-0">
                            <Link className="btn btn-primary" to={`/product/${item.ProductID}`}>
                                Item Detail
                            </Link>
                        </Col>
                    </Row>
                ))
            )}
        </Container>
    )
}